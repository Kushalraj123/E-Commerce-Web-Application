'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, Package, Settings, Users as UsersIcon, X, Loader2, Mail, Shield } from 'lucide-react'
import { isAdmin, getSession } from '@/lib/auth'

export default function AdminDashboard() {
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState([])
  const [totalProducts, setTotalProducts] = useState(0)
  const [users, setUsers] = useState([])

  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Laptops',
    description: '',
    image: '',
    stock: '50'
  })

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/products?limit=50')
      const data = await res.json()
      setProducts(data.products || [])
      setTotalProducts(data.total || 0)

    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/admin/users')
      const data = await res.json()
      setUsers(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch users:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setMounted(true)
    if (!isAdmin()) {
      window.location.href = '/admin/login'
      return
    }
    if (activeTab === 'products') fetchProducts()
    if (activeTab === 'users') fetchUsers()
  }, [activeTab])

  if (!mounted) return null
  const session = getSession()
  if (!session || session.role !== 'ADMIN') return null

  const handleAddProduct = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          rating: 0,
          reviews: 0
        })
      })
      
      if (res.ok) {
        setShowAddModal(false)
        setFormData({ name: '', price: '', category: 'Electronics', description: '', image: '' })
        fetchProducts()
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to add product')
      }
    } catch (error) {
      alert('Error adding product')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="container" style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <div style={{ display: 'flex', gap: '48px' }}>
        {/* Sidebar */}
        <aside style={{ width: '240px', flexShrink: 0 }}>
          <h2 style={{ fontSize: '24px', marginBottom: '32px' }}>Admin <span className="gradient-text">Panel</span></h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <TabButton 
              active={activeTab === 'products'} 
              onClick={() => setActiveTab('products')} 
              icon={<Package size={20} />} 
              label="Products" 
            />
            <TabButton 
              active={activeTab === 'orders'} 
              onClick={() => setActiveTab('orders')} 
              icon={<Settings size={20} />} 
              label="Orders" 
            />
            <TabButton 
              active={activeTab === 'users'} 
              onClick={() => setActiveTab('users')} 
              icon={<UsersIcon size={20} />} 
              label="Users" 
            />
          </div>
        </aside>

        {/* Content */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <div>
              <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Management</h1>
              {activeTab === 'products' && (
                <p style={{ color: 'var(--text-muted)' }}>Total catalog products: <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{totalProducts}</span></p>
              )}
              {activeTab === 'users' && (

                <p style={{ color: 'var(--text-muted)' }}>Total registered users: <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{users.length}</span></p>
              )}
            </div>
            {activeTab === 'products' && (
              <button 
                onClick={() => setShowAddModal(true)}
                className="btn-primary" 
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Plus size={20} /> Add New Product
              </button>
            )}
          </div>

          <div style={{ 
            background: 'var(--card-bg)', 
            border: '1px solid var(--card-border)', 
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
          }}>
            {loading ? (
              <div style={{ padding: '80px', textAlign: 'center' }}>
                <Loader2 className="animate-spin" size={40} color="var(--primary)" style={{ margin: '0 auto' }} />
                <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>Loading {activeTab}...</p>
              </div>
            ) : activeTab === 'products' ? (
              products.length === 0 ? (
                <div style={{ padding: '80px', textAlign: 'center' }}>
                  <Package size={60} style={{ margin: '0 auto 24px', opacity: 0.1 }} />
                  <p style={{ color: 'var(--text-muted)' }}>No products found.</p>
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                      <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '600' }}>Product</th>
                      <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '600' }}>Category</th>
                      <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '600' }}>Price</th>
                      <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '600' }}>Stock</th>
                      <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '600' }}>Actions</th>
                    </tr>

                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} style={{ borderBottom: '1px solid var(--card-border)', transition: 'background 0.2s' }}>
                        <td style={{ padding: '20px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <img src={p.image || '/placeholder.png'} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                            <span style={{ fontWeight: '500' }}>{p.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: '20px', color: 'var(--text-muted)' }}>{p.category}</td>
                        <td style={{ padding: '20px', fontWeight: '600' }}>₹{p.price.toLocaleString('en-IN')}</td>
                        <td style={{ padding: '20px' }}>
                          <span style={{ 
                            padding: '4px 10px', 
                            borderRadius: '6px', 
                            fontSize: '13px',
                            background: p.stock > 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 75, 75, 0.1)',
                            color: p.stock > 0 ? '#10b981' : '#ff4b4b',
                            fontWeight: '600'
                          }}>
                            {p.stock || 0} left
                          </span>
                        </td>
                        <td style={{ padding: '20px' }}>

                          <div style={{ display: 'flex', gap: '12px' }}>
                            <button style={{ color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer' }}><Edit size={18} /></button>
                            <button style={{ color: '#ff4b4b', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
            ) : activeTab === 'users' ? (
              users.length === 0 ? (
                <div style={{ padding: '80px', textAlign: 'center' }}>
                  <UsersIcon size={60} style={{ margin: '0 auto 24px', opacity: 0.1 }} />
                  <p style={{ color: 'var(--text-muted)' }}>No users found.</p>
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                      <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '600' }}>User</th>
                      <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '600' }}>Email</th>
                      <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '600' }}>Role</th>
                      <th style={{ padding: '20px', color: 'var(--text-muted)', fontWeight: '600' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} style={{ borderBottom: '1px solid var(--card-border)', transition: 'background 0.2s' }}>
                        <td style={{ padding: '20px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '32px', height: '32px', background: 'rgba(110, 89, 255, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <UsersIcon size={16} color="var(--primary)" />
                            </div>
                            <span style={{ fontWeight: '500' }}>{u.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: '20px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                            <Mail size={14} /> {u.email}
                          </div>
                        </td>
                        <td style={{ padding: '20px' }}>
                          <div style={{ 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '6px', 
                            padding: '4px 10px', 
                            borderRadius: '8px', 
                            fontSize: '12px', 
                            fontWeight: '600',
                            background: u.role === 'ADMIN' ? 'rgba(110, 89, 255, 0.1)' : 'rgba(255,255,255,0.05)',
                            color: u.role === 'ADMIN' ? 'var(--primary)' : 'var(--text-muted)'
                          }}>
                            <Shield size={12} /> {u.role}
                          </div>
                        </td>
                        <td style={{ padding: '20px' }}>
                          <div style={{ display: 'flex', gap: '12px' }}>
                            <button style={{ color: '#ff4b4b', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
            ) : (
              <div style={{ padding: '80px', textAlign: 'center' }}>
                <Settings size={60} style={{ margin: '0 auto 24px', opacity: 0.1 }} />
                <p style={{ color: 'var(--text-muted)' }}>Order management coming soon.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Product Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              style={{ 
                position: 'relative', 
                background: 'var(--card-bg)', 
                border: '1px solid var(--card-border)', 
                borderRadius: '32px', 
                padding: '40px', 
                width: '100%', 
                maxWidth: '500px',
                maxHeight: '90vh',
                overflowY: 'auto'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <h2 style={{ fontSize: '24px' }}>Add New <span className="gradient-text">Product</span></h2>
                <button onClick={() => setShowAddModal(false)} style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="input-group">
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>Product Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', borderRadius: '12px', color: 'white' }} 
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="input-group">
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>Price (₹)</label>
                    <input 
                      required
                      type="number" 
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', borderRadius: '12px', color: 'white' }} 
                    />
                  </div>
                  <div className="input-group">
                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>Initial Stock</label>
                    <input 
                      required
                      type="number" 
                      value={formData.stock}
                      onChange={(e) => setFormData({...formData, stock: e.target.value})}
                      style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', borderRadius: '12px', color: 'white' }} 
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>Category</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    style={{ 
                      width: '100%', 
                      padding: '12px 16px', 
                      background: 'rgba(255,255,255,0.05)', 
                      border: '1px solid var(--card-border)', 
                      borderRadius: '12px', 
                      color: 'white',
                      appearance: 'none',
                      cursor: 'pointer'
                    }}
                  >

                      <option style={{ background: '#1a1a1a', color: 'white' }}>Electronics</option>
                      <option style={{ background: '#1a1a1a', color: 'white' }}>Audio</option>
                      <option style={{ background: '#1a1a1a', color: 'white' }}>Smart Home</option>
                      <option style={{ background: '#1a1a1a', color: 'white' }}>Photography</option>
                      <option style={{ background: '#1a1a1a', color: 'white' }}>Wearables</option>
                    </select>
                  </div>


                <div className="input-group">
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>Image URL</label>
                  <input 
                    type="text" 
                    placeholder="https://example.com/image.jpg"
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', borderRadius: '12px', color: 'white' }} 
                  />
                </div>

                <div className="input-group">
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>Description</label>
                  <textarea 
                    rows="3"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', borderRadius: '12px', color: 'white', resize: 'none' }} 
                  />
                </div>

                <button 
                  disabled={isSubmitting}
                  className="btn-primary" 
                  style={{ width: '100%', padding: '16px', marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: isSubmitting ? 0.7 : 1 }}
                >
                  {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
                  {isSubmitting ? 'Adding Product...' : 'Add Product'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  )
}

function TabButton({ active, onClick, icon, label }) {
  return (
    <button 
      onClick={onClick}
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px', 
        padding: '12px 16px', 
        borderRadius: '12px',
        width: '100%',
        textAlign: 'left',
        background: active ? 'rgba(110, 89, 255, 0.1)' : 'transparent',
        color: active ? 'var(--primary)' : 'var(--text-muted)',
        fontWeight: active ? '600' : '400',
        transition: 'all 0.2s ease',
        border: 'none',
        cursor: 'pointer'
      }}
    >
      {icon} {label}
    </button>
  )
}
