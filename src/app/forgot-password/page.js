'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { KeyRound, ArrowLeft, Send } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Mock password reset request
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 1500)
  }

  if (success) {
    return (
      <main className="container" style={{ paddingTop: '120px', display: 'flex', justifyContent: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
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
          <div style={{ width: '64px', height: '64px', background: 'rgba(110, 89, 255, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <Send size={32} color="var(--primary)" />
          </div>
          <h1 style={{ fontSize: '32px', marginBottom: '12px' }}>Check your <span className="gradient-text">Email</span></h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>We've sent a password reset link to <strong>{email}</strong>.</p>
          <a href="/login" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>
            <ArrowLeft size={16} /> Back to login
          </a>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="container" style={{ paddingTop: '120px', display: 'flex', justifyContent: 'center' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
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
        <div style={{ width: '64px', height: '64px', background: 'rgba(110, 89, 255, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          <KeyRound size={32} color="var(--primary)" />
        </div>
        <h1 style={{ fontSize: '32px', marginBottom: '12px' }}>Forgot <span className="gradient-text">Password?</span></h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>No worries, we'll send you reset instructions.</p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: 'var(--text-muted)' }}>Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              style={{ 
                width: '100%', 
                background: 'rgba(255,255,255,0.03)', 
                border: '1px solid var(--card-border)', 
                borderRadius: '12px', 
                padding: '12px 16px',
                color: 'white'
              }}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary" 
            style={{ 
              padding: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '12px',
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Sending...' : 'Reset Password'}
          </button>
        </form>

        <div style={{ marginTop: '32px', fontSize: '14px' }}>
          <a href="/login" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--text-muted)', textDecoration: 'none' }}>
            <ArrowLeft size={16} /> Back to login
          </a>
        </div>
      </motion.div>
    </main>
  )
}
