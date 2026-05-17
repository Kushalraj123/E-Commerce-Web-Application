'use client'
import { motion } from 'framer-motion'
import { ShieldCheck, Users, Target, Zap } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="container" style={{ paddingTop: '120px' }}>
      <section style={{ textAlign: 'center', marginBottom: '80px' }}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '56px', marginBottom: '24px' }}
        >
          About <span className="gradient-text">Lumina</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ fontSize: '20px', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}
        >
          We are redefining the future of e-commerce by blending cutting-edge technology 
          with premium curated experiences.
        </motion.p>
      </section>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '40px',
        marginBottom: '100px'
      }}>
        <AboutCard 
          icon={<Target size={32} color="var(--primary)" />}
          title="Our Mission"
          desc="To provide an unparalleled shopping experience that combines luxury with absolute convenience."
        />
        <AboutCard 
          icon={<ShieldCheck size={32} color="var(--primary)" />}
          title="Our Commitment"
          desc="Security, authenticity, and customer satisfaction are at the heart of everything we do."
        />
        <AboutCard 
          icon={<Users size={32} color="var(--primary)" />}
          title="Our Community"
          desc="Join thousands of satisfied customers who have already elevated their lifestyle with Lumina."
        />
      </div>

      <section style={{ 
        background: 'var(--card-bg)', 
        border: '1px solid var(--card-border)', 
        borderRadius: '32px',
        padding: '60px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ 
          position: 'absolute', 
          top: '-50%', 
          left: '-10%', 
          width: '400px', 
          height: '400px', 
          background: 'var(--primary)', 
          filter: 'blur(100px)', 
          opacity: 0.1,
          borderRadius: '50%'
        }}></div>

        <h2 style={{ fontSize: '36px', marginBottom: '24px' }}>Ready to experience the <span className="gradient-text">future</span>?</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '18px' }}>
          Explore our collection of premium products today.
        </p>
        <a href="/products" className="btn-primary" style={{ padding: '16px 40px', fontSize: '18px' }}>
          Shop Now
        </a>
      </section>
    </main>
  )
}

function AboutCard({ icon, title, desc }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      style={{ 
        padding: '40px', 
        background: 'var(--card-bg)', 
        border: '1px solid var(--card-border)', 
        borderRadius: '24px',
        textAlign: 'left'
      }}
    >
      <div style={{ marginBottom: '24px' }}>{icon}</div>
      <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>{title}</h3>
      <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{desc}</p>
    </motion.div>
  )
}
