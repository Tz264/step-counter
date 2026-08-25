'use client'

import { Flame, MapPin, Clock, Award, Calendar } from 'lucide-react'
import ProgressBar from './ProgressBar'

interface TodayStepCardProps {
  stepCount: number
  targetGoal: number
  dateStr?: string
}

export default function TodayStepCard({
  stepCount,
  targetGoal,
  dateStr,
}: TodayStepCardProps) {
  // Calculs d'estimations moyennes (basées sur des standards de marche)
  const distanceKm = ((stepCount * 0.00076)).toFixed(2)
  const calories = Math.round(stepCount * 0.04)
  const activeMinutes = Math.round(stepCount / 105)

  // Formatage de la date en français
  const formattedDate = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(dateStr ? new Date(dateStr) : new Date())

  const isGoalReached = stepCount >= targetGoal

  return (
    <section className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* En-tête de la carte */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'capitalize' }}>
            <Calendar size={14} color="var(--accent-indigo-light)" />
            <span>{formattedDate}</span>
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginTop: '0.2rem' }}>
            Aujourd&apos;hui
          </h2>
        </div>

        {isGoalReached && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid var(--border-emerald)',
              color: 'var(--accent-emerald-light)',
              fontSize: '0.8rem',
              fontWeight: '600',
            }}
          >
            <Award size={15} />
            <span>Objectif atteint !</span>
          </div>
        )}
      </div>

      {/* Compteur principal */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem' }}>
        <span
          style={{
            fontSize: '3.25rem',
            fontWeight: '800',
            letterSpacing: '-0.03em',
            lineHeight: '1',
            background: 'linear-gradient(135deg, #ffffff 0%, #d1d5db 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {stepCount.toLocaleString('fr-FR')}
        </span>
        <span style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
          / {targetGoal.toLocaleString('fr-FR')} pas
        </span>
      </div>

      {/* Jauge de progression */}
      <ProgressBar current={stepCount} target={targetGoal} />

      {/* Statistiques dérivées */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.75rem',
          paddingTop: '0.5rem',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
            <MapPin size={13} color="#38bdf8" />
            <span>Distance</span>
          </div>
          <span style={{ fontSize: '1.05rem', fontWeight: '700' }}>
            {distanceKm} <span style={{ fontSize: '0.75rem', fontWeight: '500', color: 'var(--text-secondary)' }}>km</span>
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
            <Flame size={13} color="#f97316" />
            <span>Calories</span>
          </div>
          <span style={{ fontSize: '1.05rem', fontWeight: '700' }}>
            {calories} <span style={{ fontSize: '0.75rem', fontWeight: '500', color: 'var(--text-secondary)' }}>kcal</span>
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
            <Clock size={13} color="#a855f7" />
            <span>Temps actif</span>
          </div>
          <span style={{ fontSize: '1.05rem', fontWeight: '700' }}>
            {activeMinutes} <span style={{ fontSize: '0.75rem', fontWeight: '500', color: 'var(--text-secondary)' }}>min</span>
          </span>
        </div>
      </div>
    </section>
  )
}
