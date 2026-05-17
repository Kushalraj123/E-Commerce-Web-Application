'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Star, ShieldCheck, Zap, Loader2 } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const res = await fetch('/api/products?limit=3')
        const data = await res.json()
        if (data.products) {
          setFeaturedProducts(data.products)
        }
      } catch (error) {
        console.error('Failed to fetch featured products:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchFeatured()
  }, [])

  return (
    <main>
      {/* Hero Section */}
      <section style={{ padding: '120px 0 80px', overflow: 'hidden', position: 'relative' }}>
        <div style={{ 
          position: 'absolute', 
          top: '-20%', 
          right: '-10%', 
          width: '500px', 
          height: '500px', 
          background: 'var(--primary)', 
          filter: 'blur(150px)', 
          opacity: 0.15,
          borderRadius: '50%'
        }}></div>
        
        <div className="container">
          <div style={{ maxWidth: '800px' }}>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontSize: '72px', lineHeight: '1.1', marginBottom: '24px' }}
            >
              Elevate Your <span className="gradient-text">Lifestyle</span> with Lumina
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              style={{ fontSize: '20px', color: 'var(--text-muted)', marginBottom: '40px', lineHeight: '1.6' }}
            >
              Experience the pinnacle of online shopping. Hand-curated premium products 
              delivered with unparalleled speed and elegance.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{ display: 'flex', gap: '16px' }}
            >
              <a href="/products" className="btn-primary" style={{ fontSize: '18px', padding: '16px 32px' }}>
                Shop Collection
              </a>
              <a href="/about" style={{ 
                padding: '16px 32px', 
                borderRadius: '12px', 
                border: '1px solid var(--card-border)',
                fontWeight: '600'
              }}>
                Learn More
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 0' }}>
        <div className="container" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '32px' 
        }}>
          <FeatureCard 
            icon={<ShoppingBag size={24} color="var(--primary)" />} 
            title="Premium Selection" 
            desc="Only the finest quality products make it to our catalog."
          />
          <FeatureCard 
            icon={<Zap size={24} color="var(--primary)" />} 
            title="Rapid Delivery" 
            desc="Global shipping in record time with real-time tracking."
          />
          <FeatureCard 
            icon={<ShieldCheck size={24} color="var(--primary)" />} 
            title="Secure Checkout" 
            desc="Advanced encryption for your peace of mind."
          />
          <FeatureCard 
            icon={<Star size={24} color="var(--primary)" />} 
            title="Elite Support" 
            desc="24/7 dedicated concierge service for all customers."
          />
        </div>
      </section>

      {/* Featured Products Preview */}
      <section style={{ padding: '80px 0 120px' }}>
        <div className="container">
          <h2 style={{ fontSize: '36px', marginBottom: '48px' }}>Featured <span className="gradient-text">Masterpieces</span></h2>
          
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '100px 0' }}>
              <Loader2 className="animate-spin" size={48} color="var(--primary)" />
            </div>
          ) : (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
              gap: '40px' 
            }}>
              {featuredProducts.map((product) => (
                <motion.div 
                  key={product.id}
                  whileHover={{ y: -10 }}
                  style={{ 
                    background: 'var(--card-bg)', 
                    border: '1px solid var(--card-border)', 
                    borderRadius: '24px',
                    overflow: 'hidden',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer'
                  }}
                  onClick={(e) => {
                    if (e.target.tagName !== 'BUTTON') {
                      window.location.href = `/products/${product.id}`
                    }
                  }}
                >
                  <div style={{ 
                    height: '300px', 
                    background: 'rgba(255,255,255,0.05)', 
                    borderRadius: '16px',
                    marginBottom: '20px',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <img 
                      src={product.image || '/placeholder.png'} 
                      alt={product.name}
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        display: 'block'
                      }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?q=80&w=800&auto=format&fit=crop'
                      }}
                    />
                  </div>

                  <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>{product.name}</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '14px' }}>{product.description}</p>
                  <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{product.price.toLocaleString('en-IN')}</span>
                    <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>Add to Cart</button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div style={{ 
      padding: '32px', 
      background: 'var(--card-bg)', 
      border: '1px solid var(--card-border)', 
      borderRadius: '24px',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ 
        width: '48px', 
        height: '48px', 
        background: 'rgba(110, 89, 255, 0.1)', 
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '20px'
      }}>
        {icon}
      </div>
      <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>{title}</h3>
      <p style={{ color: 'var(--text-muted)', lineHeight: '1.5' }}>{desc}</p>
    </div>
  )
}
