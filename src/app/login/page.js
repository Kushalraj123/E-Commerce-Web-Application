'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LogIn, User, ShieldCheck, ArrowLeft } from 'lucide-react'
import { setSession } from '@/lib/auth'

export default function LoginPage() {
  const [view, setView] = useState('select') // 'select' or 'user'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role: 'USER' })
      })

      const data = await res.json()

      if (res.ok) {
        setSession(data.user)
        window.location.href = '/'
      } else {
        setError(data.error || 'Invalid credentials')
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '120px' }}>
      <AnimatePresence mode="wait">
        {view === 'select' ? (
          <motion.div 
            key="select"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{ textAlign: 'center', maxWidth: '600px', width: '100%' }}
          >
            <h1 style={{ fontSize: '42px', marginBottom: '16px' }}>Welcome to <span className="gradient-text">Lumina</span></h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '48px', fontSize: '18px' }}>Please select your portal to continue.</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <motion.div 
                whileHover={{ y: -8, border: '1px solid var(--primary)' }}
                onClick={() => setView('user')}
                style={{ 
                  background: 'var(--card-bg)', 
                  border: '1px solid var(--card-border)', 
                  padding: '40px', 
                  borderRadius: '32px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '20px'
                }}
              >
                <div style={{ width: '64px', height: '64px', background: 'rgba(110, 89, 255, 0.1)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User size={32} color="var(--primary)" />
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Customer</h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Shop, track orders, and manage profile.</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -8, border: '1px solid #ff4b4b' }}
                onClick={() => window.location.href = '/admin/login'}
                style={{ 
                  background: 'var(--card-bg)', 
                  border: '1px solid var(--card-border)', 
                  padding: '40px', 
                  borderRadius: '32px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '20px'
                }}
              >
                <div style={{ width: '64px', height: '64px', background: 'rgba(255, 75, 75, 0.1)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShieldCheck size={32} color="#ff4b4b" />
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Staff</h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Inventory, analytics, and store management.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="user-login"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            style={{ 
              background: 'var(--card-bg)', 
              border: '1px solid var(--card-border)', 
              borderRadius: '32px', 
              padding: '48px',
              width: '100%',
              maxWidth: '480px',
              textAlign: 'center'
            }}
          >
            <button 
              onClick={() => setView('select')}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '32px', fontSize: '14px' }}
            >
              <ArrowLeft size={16} /> Back
            </button>

            <h1 style={{ fontSize: '32px', marginBottom: '12px' }}>Customer <span className="gradient-text">Login</span></h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Enter your credentials to access your account.</p>

            {error && (
              <div style={{ background: 'rgba(255, 75, 75, 0.1)', border: '1px solid #ff4b4b', color: '#ff4b4b', padding: '12px', borderRadius: '12px', marginBottom: '24px', fontSize: '14px' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ textAlign: 'left' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: 'var(--text-muted)' }}>Email Address</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '12px 16px', color: 'white' }}
                />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <label style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Password</label>
                  <a href="/forgot-password" style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '600' }}>Forgot password?</a>
                </div>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '12px 16px', color: 'white' }}
                />
              </div>
              <button type="submit" disabled={loading} className="btn-primary" style={{ padding: '16px', marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Signing In...' : 'Sign In'}
                <LogIn size={20} />
              </button>
            </form>

            <div style={{ marginTop: '32px', fontSize: '14px', color: 'var(--text-muted)' }}>
              Don't have an account? <a href="/register" style={{ color: 'var(--primary)', fontWeight: '600' }}>Register now</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

