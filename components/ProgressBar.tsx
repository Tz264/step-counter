'use client'

import { Sparkles, Trophy } from 'lucide-react'

interface ProgressBarProps {
  current: number
  target: number
}

export default function ProgressBar({ current, target }: ProgressBarProps) {
  const percentage = target > 0 ? Math.round((current / target) * 100) : 0
  const visualPercentage = Math.min(100, Math.max(0, percentage))
  const isGoalReached = current >= target
  const remaining = Math.max(0, target - current)

  const getMotivationalText = () => {
    if (current === 0) return 'Commencez votre journée du bon pied !'
    if (percentage < 25) return 'Premier élan, chaque pas compte !'
    if (percentage < 50) return 'En bonne voie, continuez sur ce rythme !'
    if (percentage < 75) return 'Plus de la moitié ! Vous y êtes presque.'
    if (percentage < 100) return `Dernière ligne droite ! Plus que ${remaining.toLocaleString('fr-FR')} pas.`
    return 'Objectif quotidien accompli ! Bravo ! 🎉'
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
      {/* En-tête de la jauge */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          {isGoalReached ? (
            <Trophy size={16} color="#fbbf24" />
          ) : (
            <Sparkles size={16} color="var(--accent-emerald-light)" />
          )}
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: isGoalReached ? '#fbbf24' : 'var(--text-secondary)' }}>
            {getMotivationalText()}
          </span>
        </div>
        <span
          style={{
            fontSize: '0.9rem',
            fontWeight: '700',
            color: isGoalReached ? 'var(--accent-emerald-light)' : 'var(--text-primary)',
          }}
        >
          {percentage}%
        </span>
      </div>

      {/* Barre de progression avec conteneur */}
      <div
        style={{
          width: '100%',
          height: '14px',
          backgroundColor: 'rgba(255, 255, 255, 0.06)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
          padding: '2px',
          border: '1px solid var(--border-subtle)',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: `${visualPercentage}%`,
            height: '100%',
            borderRadius: 'var(--radius-full)',
            background: isGoalReached
              ? 'linear-gradient(90deg, #10b981 0%, #34d399 50%, #6ee7b7 100%)'
              : 'linear-gradient(90deg, #6366f1 0%, #10b981 100%)',
            boxShadow: isGoalReached
              ? '0 0 12px rgba(52, 211, 153, 0.6)'
              : '0 0 8px rgba(16, 185, 129, 0.3)',
            transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1), background 0.3s ease',
          }}
        />
      </div>

      {/* Résumé textuel */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        <span>0 pas</span>
        <span>Objectif : {target.toLocaleString('fr-FR')} pas</span>
      </div>
    </div>
  )
}
