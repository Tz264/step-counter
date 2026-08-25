'use client'

import { DailyStep } from '@/types/database.types'
import { History, CheckCircle2, Footprints } from 'lucide-react'

interface StepHistoryProps {
  history: DailyStep[]
}

export default function StepHistory({ history }: StepHistoryProps) {
  const formatDate = (dateStr: string) => {
    // Calcul de la différence relative par rapport à aujourd'hui
    const entryDate = new Date(dateStr)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    // Normalisation de la date d'entrée
    const normalizedEntry = new Date(entryDate.getFullYear(), entryDate.getMonth(), entryDate.getDate())
    const diffDays = Math.round((today.getTime() - normalizedEntry.getTime()) / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return "Aujourd'hui"
    if (diffDays === 1) return 'Hier'

    return new Intl.DateTimeFormat('fr-FR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    }).format(entryDate)
  }

  return (
    <section className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <History size={18} color="var(--accent-indigo-light)" />
        <h3 style={{ fontSize: '1.05rem', fontWeight: '700' }}>
          Historique récent
        </h3>
      </div>

      {history.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '2rem 1rem',
            color: 'var(--text-muted)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.03)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Footprints size={24} color="var(--text-muted)" />
          </div>
          <p style={{ fontSize: '0.9rem' }}>
            Aucun historique enregistré pour l&apos;instant.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {history.map((item) => {
            const goal = item.target_goal || 10000
            const percentage = Math.min(100, Math.round((item.step_count / goal) * 100))
            const isCompleted = item.step_count >= goal

            return (
              <div
                key={item.id || item.date}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      color: 'var(--text-secondary)',
                      textTransform: 'capitalize',
                    }}
                  >
                    {formatDate(item.date)}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: '700' }}>
                      {item.step_count.toLocaleString('fr-FR')}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      / {goal.toLocaleString('fr-FR')}
                    </span>
                    {isCompleted && (
                      <CheckCircle2 size={15} color="var(--accent-emerald-light)" />
                    )}
                  </div>
                </div>

                {/* Mini jauge */}
                <div
                  style={{
                    width: '100%',
                    height: '6px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: 'var(--radius-full)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${percentage}%`,
                      height: '100%',
                      borderRadius: 'var(--radius-full)',
                      background: isCompleted
                        ? 'linear-gradient(90deg, #10b981, #34d399)'
                        : 'linear-gradient(90deg, #6366f1, #10b981)',
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
