'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck, Loader2 } from 'lucide-react'
import { useCart } from '@/components/CartContext'
import Image from 'next/image'
import { useParams, useRouter } from 'next/navigation'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const router = useRouter()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${id}`)
        if (!res.ok) throw new Error('Product not found')
        const data = await res.json()
        setProduct(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Loader2 className="animate-spin" size={48} color="var(--primary)" />
      </div>
    )
  }

  if (!product) {
    return (
      <div style={{ textAlign: 'center', paddingTop: '150px' }}>
        <h1>Product Not Found</h1>
        <button onClick={() => router.back()} className="btn-secondary" style={{ marginTop: '20px' }}>Go Back</button>
      </div>
    )
  }

  return (
    <main className="container" style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <button 
        onClick={() => router.back()} 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px', 
          background: 'none', 
          border: 'none', 
          color: 'var(--text-muted)', 
          cursor: 'pointer',
          marginBottom: '32px'
        }}
      >
        <ArrowLeft size={20} /> Back to Catalog
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '64px', alignItems: 'start' }}>
        {/* Product Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ 
            background: 'var(--card-bg)', 
            border: '1px solid var(--card-border)', 
            borderRadius: '32px', 
            padding: '40px',
            position: 'relative',
            height: '500px'
          }}
        >
          <Image 
            src={product.image || '/placeholder.png'} 
            alt={product.name}
            fill
            priority
            style={{ objectFit: 'contain', padding: '20px' }}
          />
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div style={{ fontSize: '14px', color: 'var(--primary)', fontWeight: 'bold', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {product.category}
          </div>
          <h1 style={{ fontSize: '48px', marginBottom: '16px', lineHeight: '1.2' }}>{product.name}</h1>
          
          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={18} fill="var(--primary)" color="var(--primary)" />
            ))}
            <span style={{ color: 'var(--text-muted)', marginLeft: '8px' }}>(128 reviews)</span>
          </div>

          <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '32px' }}>
            ₹{product.price.toLocaleString('en-IN')}
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '18px', lineHeight: '1.6', marginBottom: '40px' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', gap: '20px', marginBottom: '48px' }}>
            <button 
              className="btn-primary" 
              style={{ flex: 1, padding: '18px', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}
              onClick={() => addToCart(product)}
            >
              <ShoppingCart size={22} /> Add to Cart
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid var(--card-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Truck size={20} color="var(--primary)" />
              <div style={{ fontSize: '14px' }}>
                <div style={{ fontWeight: '600' }}>Free Shipping</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Orders over ₹5,000</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ShieldCheck size={20} color="var(--primary)" />
              <div style={{ fontSize: '14px' }}>
                <div style={{ fontWeight: '600' }}>2 Year Warranty</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Full coverage</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
