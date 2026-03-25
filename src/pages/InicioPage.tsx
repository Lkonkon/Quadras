import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import styles from './LoginPage.module.css'

export function InicioPage() {
  const [session, setSession] = useState<Session | null | undefined>(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => subscription.unsubscribe()
  }, [])

  if (session === undefined) {
    return (
      <div className={styles.layout}>
        <div className={styles.bgPattern} aria-hidden />
        <p className={styles.heroLead} style={{ padding: '2rem', margin: 0 }}>
          Carregando…
        </p>
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  async function handleSignOut() {
    await supabase.auth.signOut()
  }

  return (
    <div className={styles.layout}>
      <div className={styles.bgPattern} aria-hidden />
      <div className={styles.shell} style={{ gridTemplateColumns: '1fr', maxWidth: 560 }}>
        <main className={styles.panel} style={{ padding: '2rem' }}>
          <div className={styles.card}>
            <h1 className={styles.title}>Bem-vindo</h1>
            <p className={styles.subtitle} style={{ marginBottom: '1rem' }}>
              Você está conectado como {session.user.email}
            </p>
            <p className={styles.footer} style={{ marginTop: 0 }}>
              <button type="button" className={styles.submit} onClick={handleSignOut}>
                Sair
              </button>
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}
