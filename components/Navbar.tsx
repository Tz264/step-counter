'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Footprints, LogOut, User } from 'lucide-react'

interface NavbarProps {
  userEmail?: string | null
}

export default function Navbar({ userEmail }: NavbarProps) {
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.25rem 0',
        borderBottom: '1px solid var(--border-subtle)',
        marginBottom: '1.5rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(99, 102, 241, 0.2) 100%)',
            border: '1px solid var(--border-emerald)',
            boxShadow: 'var(--shadow-glow)',
          }}
        >
          <Footprints size={22} color="var(--accent-emerald-light)" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.02em' }}>
            Step Counter
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <User size={12} color="var(--text-muted)" />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {userEmail ?? 'Utilisateur'}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={handleSignOut}
        className="btn btn-secondary"
        style={{
          padding: '0.5rem 0.85rem',
          fontSize: '0.85rem',
          borderRadius: 'var(--radius-sm)',
        }}
        title="Se déconnecter"
      >
        <LogOut size={16} />
        <span className="hide-mobile">Déconnexion</span>
      </button>
    </header>
  )
}
