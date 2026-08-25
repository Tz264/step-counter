import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Dashboard from '@/components/Dashboard'
import { DailyStep } from '@/types/database.types'

export const revalidate = 0 // Données toujours fraîches

export default async function HomePage() {
  const supabase = await createClient()

  // 1. Vérification de la session utilisateur
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // 2. Détermination de la date du jour (format YYYY-MM-DD local)
  const d = new Date()
  const todayDateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

  // 3. Récupération des données du jour
  const { data: todayStep } = await supabase
    .from('daily_steps')
    .select('*')
    .eq('user_id', user.id)
    .eq('date', todayDateStr)
    .maybeSingle()

  // 4. Récupération de l'historique des 14 derniers jours
  const { data: historySteps } = await supabase
    .from('daily_steps')
    .select('*')
    .eq('user_id', user.id)
    .order('date', { ascending: false })
    .limit(14)

  return (
    <main style={{ minHeight: '100vh', paddingBottom: '3rem' }}>
      <Dashboard
        userEmail={user.email ?? null}
        userId={user.id}
        initialTodayStep={(todayStep as DailyStep | null) ?? null}
        initialHistory={(historySteps as DailyStep[] | null) ?? []}
      />
    </main>
  )
}
