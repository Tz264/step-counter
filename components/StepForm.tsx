'use client'

import { useState } from 'react'
import { Plus, Minus, Check, RotateCcw } from 'lucide-react'

interface StepFormProps {
  currentSteps: number
  onSave: (newCount: number) => Promise<void>
  isSaving: boolean
}

export default function StepForm({
  currentSteps,
  onSave,
  isSaving,
}: StepFormProps) {
  const [prevCurrentSteps, setPrevCurrentSteps] = useState(currentSteps)
  const [steps, setSteps] = useState<number>(currentSteps)

  // Synchronisation lors du changement de prop sans effet en cascade (conforme React 19)
  if (currentSteps !== prevCurrentSteps) {
    setPrevCurrentSteps(currentSteps)
    setSteps(currentSteps)
  }

  const handleIncrement = (delta: number) => {
    setSteps((prev) => Math.max(0, prev + delta))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSave(steps)
  }

  return (
    <section className="card">
      <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1rem' }}>
        Mettre à jour les pas du jour
      </h3>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Champ de saisie direct */}
        <div className="input-group">
          <label className="input-label" htmlFor="stepInput">
            Nombre de pas total
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              id="stepInput"
              type="number"
              min="0"
              max="150000"
              step="1"
              value={steps === 0 ? '' : steps}
              placeholder="0"
              onChange={(e) => {
                const val = parseInt(e.target.value, 10)
                setSteps(isNaN(val) ? 0 : Math.max(0, val))
              }}
              className="input-field"
              style={{ fontSize: '1.25rem', fontWeight: '700' }}
            />
            <button
              type="button"
              onClick={() => setSteps(0)}
              className="btn btn-secondary"
              title="Remettre à zéro"
              style={{ padding: '0 0.85rem' }}
            >
              <RotateCcw size={16} color="var(--text-muted)" />
            </button>
          </div>
        </div>

        {/* Raccourcis d'incrémentation rapide */}
        <div>
          <span className="input-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
            Raccourcis rapides
          </span>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '0.5rem',
            }}
          >
            <button
              type="button"
              onClick={() => handleIncrement(500)}
              className="btn btn-secondary"
              style={{ padding: '0.55rem 0.25rem', fontSize: '0.825rem' }}
            >
              <Plus size={14} /> 500
            </button>
            <button
              type="button"
              onClick={() => handleIncrement(1000)}
              className="btn btn-secondary"
              style={{ padding: '0.55rem 0.25rem', fontSize: '0.825rem' }}
            >
              <Plus size={14} /> 1k
            </button>
            <button
              type="button"
              onClick={() => handleIncrement(2500)}
              className="btn btn-secondary"
              style={{ padding: '0.55rem 0.25rem', fontSize: '0.825rem' }}
            >
              <Plus size={14} /> 2.5k
            </button>
            <button
              type="button"
              onClick={() => handleIncrement(-500)}
              disabled={steps <= 0}
              className="btn btn-secondary"
              style={{ padding: '0.55rem 0.25rem', fontSize: '0.825rem' }}
            >
              <Minus size={14} /> 500
            </button>
          </div>
        </div>

        {/* Bouton d'enregistrement */}
        <button
          type="submit"
          disabled={isSaving}
          className="btn btn-primary"
          style={{ width: '100%', padding: '0.85rem' }}
        >
          {isSaving ? (
            <div className="spinner" />
          ) : (
            <>
              <Check size={18} />
              <span>Enregistrer mes pas</span>
            </>
          )}
        </button>
      </form>
    </section>
  )
}
