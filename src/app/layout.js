'use client'
import { useState, useEffect } from 'react'
import './globals.css'
import { CartProvider, useCart } from '@/components/CartContext'
import { getSession, logout } from '@/lib/auth'
import { User, LogOut } from 'lucide-react'

function Navbar() {
  const { count } = useCart()
  const [user, setUser] = useState(null)

  useEffect(() => {
    setUser(getSession())
  }, [])
  
  return (
    <nav className="glass" style={{ position: 'fixed', top: 0, width: '100%', height: 'var(--nav-height)', zIndex: 100, display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
        <a href="/" style={{ fontSize: '24px', fontWeight: 'bold' }} className="gradient-text">Lumina</a>
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <a href="/products" style={{ fontWeight: '500', color: 'var(--text-muted)' }}>Catalog</a>
          <a href="/cart" style={{ fontWeight: '500', color: 'var(--text-muted)' }}>Cart ({count})</a>
          {user?.role === 'ADMIN' && (
            <a href="/admin" style={{ fontWeight: '600', color: 'var(--primary)' }}>Admin</a>
          )}
          
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <a href="/profile" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>
                <User size={18} /> {user.name.split(' ')[0]}
              </a>

              <button 
                onClick={logout}
                style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid var(--card-border)', 
                  borderRadius: '12px', 
                  padding: '8px 12px',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <a href="/login" className="btn-primary" style={{ padding: '8px 20px' }}>Login</a>
          )}
        </div>
      </div>
    </nav>
  )
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <CartProvider>
          <Navbar />
          {children}
          <footer style={{ padding: '80px 0 40px', borderTop: '1px solid var(--card-border)', marginTop: '80px' }}>
            <div className="container" style={{ textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)' }}>© 2026 Lumina E-Commerce. Built for the future.</p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  )
}
