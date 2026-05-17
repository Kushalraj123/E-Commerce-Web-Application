'use client'
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, ShoppingCart, Loader2 } from 'lucide-react'
import { useCart } from '@/components/CartContext'
import Image from 'next/image'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const { addToCart } = useCart()

  const fetchProducts = useCallback(async (pageNum = 1, isLoadMore = false) => {
    if (isLoadMore) setLoadingMore(true); else setLoading(true)
    
    try {
      const res = await fetch(`/api/products?page=${pageNum}&limit=12&search=${search}&category=${category}`)
      const data = await res.json()
      
      if (data.products) {
        if (isLoadMore) {
          setProducts(prev => [...prev, ...data.products])
        } else {
          setProducts(data.products)
        }
        setTotal(data.total)
      }
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }, [search, category])

  useEffect(() => {
    setPage(1)
    fetchProducts(1, false)
  }, [search, category, fetchProducts])

  const handleLoadMore = () => {
    const nextPage = page + 1
    setPage(nextPage)
    fetchProducts(nextPage, true)
  }

  return (
    <main className="container" style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px', flexWrap: 'wrap', gap: '24px' }}>
        <h1 style={{ fontSize: '48px' }}>Our <span className="gradient-text">Catalog</span></h1>
        
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ 
                background: 'var(--card-bg)', 
                border: '1px solid var(--card-border)', 
                borderRadius: '12px', 
                padding: '12px 16px 12px 48px',
                color: 'white',
                width: '300px'
              }}
            />
          </div>
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ 
              background: 'var(--card-bg)', 
              border: '1px solid var(--card-border)', 
              borderRadius: '12px', 
              padding: '0 16px',
              color: 'white',
              height: '46px',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            {[
              'All', 'Clothes', 'Electronics', 'Makeup', 'Jewelry', 
              'Furniture', 'Groceries', 'Sports', 'Toys', 'Health', 
              'Automotive', 'Books', 'Pet Supplies', 'Audio', 'Laptops',
              'Gaming', 'Home Office', 'Mobile'
            ].map(cat => (
              <option key={cat} value={cat} style={{ background: '#121212', color: 'white' }}>{cat}</option>
            ))}

          </select>


        </div>
      </div>

      {loading && products.length === 0 ? (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
          <Loader2 className="animate-spin" size={48} color="var(--primary)" />
        </div>
      ) : (
        <>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '32px' 
          }}>
            <AnimatePresence>
              {products.map((product, index) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={product.id}
                  style={{ 
                    background: 'var(--card-bg)', 
                    border: '1px solid var(--card-border)', 
                    borderRadius: '24px',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer'
                  }}
                  onClick={(e) => {
                    // Prevent navigation if clicking the Add to Cart button
                    if (e.target.tagName !== 'BUTTON') {
                      window.location.href = `/products/${product.id}`
                    }
                  }}
                >
                  <div style={{ 
                    height: '240px', 
                    background: 'rgba(255,255,255,0.02)', 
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

                  <div style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase' }}>
                    {product.category}
                  </div>
                  <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>{product.name}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px', height: '40px', overflow: 'hidden' }}>
                    {product.description}
                  </p>
                  <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{product.price.toLocaleString('en-IN')}</span>
                    <button 
                      className="btn-primary" 
                      style={{ padding: '10px 20px', fontSize: '14px' }}
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {total > 12 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginTop: '64px' }}>
              <button 
                className="btn-secondary" 
                onClick={() => {
                  const newPage = Math.max(1, page - 1)
                  setPage(newPage)
                  fetchProducts(newPage, false)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                disabled={page === 1 || loading}
                style={{ 
                  padding: '12px 20px',
                  borderRadius: '12px',
                  background: 'var(--card-bg)',
                  border: '1px solid var(--card-border)',
                  color: page === 1 ? 'var(--text-muted)' : 'white',
                  cursor: page === 1 ? 'not-allowed' : 'pointer',
                  opacity: page === 1 ? 0.5 : 1
                }}
              >
                Previous
              </button>

              <div style={{ display: 'flex', gap: '8px' }}>
                {Array.from({ length: Math.min(5, Math.ceil(total / 12)) }, (_, i) => {
                  const pageNum = i + 1 // Simple version: just show first 5 pages
                  return (
                    <button
                      key={pageNum}
                      onClick={() => {
                        setPage(pageNum)
                        fetchProducts(pageNum, false)
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: page === pageNum ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--card-border)',
                        color: 'white',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      {pageNum}
                    </button>
                  )
                })}
                {Math.ceil(total / 12) > 5 && <span style={{ alignSelf: 'center', color: 'var(--text-muted)' }}>...</span>}
              </div>

              <button 
                className="btn-secondary" 
                onClick={() => {
                  const newPage = Math.min(Math.ceil(total / 12), page + 1)
                  setPage(newPage)
                  fetchProducts(newPage, false)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                disabled={page >= Math.ceil(total / 12) || loading}
                style={{ 
                  padding: '12px 20px',
                  borderRadius: '12px',
                  background: 'var(--card-bg)',
                  border: '1px solid var(--card-border)',
                  color: page >= Math.ceil(total / 12) ? 'var(--text-muted)' : 'white',
                  cursor: page >= Math.ceil(total / 12) ? 'not-allowed' : 'pointer',
                  opacity: page >= Math.ceil(total / 12) ? 0.5 : 1
                }}
              >
                Next
              </button>
            </div>
          )}
          
          <div style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-muted)' }}>
            Page {page} of {Math.ceil(total / 12)} ({total} total products)
          </div>

        </>
      )}
    </main>
  )
}
