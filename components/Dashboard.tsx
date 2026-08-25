'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { DailyStep } from '@/types/database.types'
import Navbar from './Navbar'
import TodayStepCard from './TodayStepCard'
import StepForm from './StepForm'
import StepHistory from './StepHistory'
import { CheckCircle2, AlertCircle } from 'lucide-react'

interface DashboardProps {
  userEmail: string | null
  userId: string
  initialTodayStep: DailyStep | null
  initialHistory: DailyStep[]
}

export default function Dashboard({
  userEmail,
  userId,
  initialTodayStep,
  initialHistory,
}: DashboardProps) {
  const supabase = createClient()

  // Date du jour au format ISO YYYY-MM-DD local
  const getTodayDateString = () => {
    const d = new Date()
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const todayDateStr = initialTodayStep?.date || getTodayDateString()
  const [todaySteps, setTodaySteps] = useState<number>(initialTodayStep?.step_count || 0)
  const [targetGoal] = useState<number>(initialTodayStep?.target_goal || 10000)
  const [history, setHistory] = useState<DailyStep[]>(initialHistory)
  const [isSaving, setIsSaving] = useState<boolean>(false)
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message })
    setTimeout(() => {
      setNotification(null)
    }, 3500)
  }

  const handleSaveSteps = async (newCount: number) => {
    setIsSaving(true)
    setNotification(null)

    try {
      // 1. Mise à jour de la table daily_steps via UPSERT sur la contrainte (user_id, date)
      const { data, error } = await supabase
        .from('daily_steps')
        .upsert(
          {
            user_id: userId,
            date: todayDateStr,
            step_count: newCount,
            target_goal: targetGoal,
          },
          {
            onConflict: 'user_id,date',
          }
        )
        .select()
        .single()

      if (error) throw error

      // 2. Mise à jour de l'état local
      setTodaySteps(newCount)

      // 3. Mise à jour ou ajout de l'entrée du jour dans l'historique
      if (data) {
        setHistory((prevHistory) => {
          const index = prevHistory.findIndex((item) => item.date === todayDateStr)
          if (index >= 0) {
            const updated = [...prevHistory]
            updated[index] = data
            return updated
          } else {
            return [data, ...prevHistory]
          }
        })
      }

      showNotification('success', 'Vos pas du jour ont été enregistrés avec succès !')
    } catch (err: unknown) {
      console.error('Erreur lors de la sauvegarde des pas:', err)
      const msg = err instanceof Error ? err.message : 'Erreur lors de la communication avec Supabase.'
      showNotification('error', `Échec de l'enregistrement : ${msg}`)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="app-container">
      {/* Navigation */}
      <Navbar userEmail={userEmail} />

      {/* Notification Toast */}
      {notification && (
        <div
          className={`alert ${notification.type === 'success' ? 'alert-success' : 'alert-error'}`}
          style={{
            animation: 'fadeIn 0.25s ease-out',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {notification.type === 'success' ? (
            <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
          ) : (
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
          )}
          <span style={{ fontWeight: 500 }}>{notification.message}</span>
        </div>
      )}

      {/* Carte du jour (Grand compteur & jauges) */}
      <TodayStepCard
        stepCount={todaySteps}
        targetGoal={targetGoal}
        dateStr={todayDateStr}
      />

      {/* Formulaire de saisie & Raccourcis rapides */}
      <StepForm
        currentSteps={todaySteps}
        onSave={handleSaveSteps}
        isSaving={isSaving}
      />

      {/* Historique des derniers jours */}
      <StepHistory history={history} />
    </div>
  )
}
