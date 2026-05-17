'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Mail, Shield, ArrowLeft, LogOut, Package, ShoppingCart, Clock, CheckCircle, Loader2, Plus, Minus, X, Truck, Home, Box } from 'lucide-react'


import { getSession, logout } from '@/lib/auth'
import { useCart } from '@/components/CartContext'

export default function ProfilePage() {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('account') // account, orders, cart
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const { cart, total, count, updateQuantity, removeFromCart } = useCart()


  useEffect(() => {
    const session = getSession()
    if (!session) {
      window.location.href = '/login'
    } else {
      setUser(session)
    }
  }, [])

  useEffect(() => {
    if (user && activeTab === 'orders') {
      fetchOrders()
    }
  }, [user, activeTab])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const res = await fetch(`/api/user/orders?userId=${user.id}`)
      const data = await res.json()
      setOrders(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch orders:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!user) return null

  return (
    <main className="container" style={{ paddingTop: '150px', paddingBottom: '100px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '48px' }}>
        
        {/* Sidebar Navigation */}
        <aside>
          <div style={{ 
            background: 'var(--card-bg)', 
            border: '1px solid var(--card-border)', 
            borderRadius: '24px', 
            padding: '32px',
            position: 'sticky',
            top: '120px'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ width: '80px', height: '80px', background: 'rgba(110, 89, 255, 0.1)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <User size={40} color="var(--primary)" />
              </div>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold' }}>{user.name}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Member since 2026</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <NavButton active={activeTab === 'account'} onClick={() => setActiveTab('account')} icon={<User size={18} />} label="Account Details" />
              <NavButton active={activeTab === 'orders'} onClick={() => setActiveTab('orders')} icon={<Package size={18} />} label="My Orders" />
              <NavButton active={activeTab === 'cart'} onClick={() => setActiveTab('cart')} icon={<ShoppingCart size={18} />} label="My Cart" />
              
              <div style={{ height: '1px', background: 'var(--card-border)', margin: '16px 0' }}></div>
              
              <button 
                onClick={logout}
                style={{ 
                  width: '100%', 
                  padding: '12px 16px', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px', 
                  color: '#ff4b4b',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '15px'
                }}
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <section>
          <AnimatePresence mode="wait">
            {activeTab === 'account' && (
              <motion.div 
                key="account"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h1 style={{ fontSize: '32px', marginBottom: '32px' }}>Account <span className="gradient-text">Details</span></h1>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <InfoCard icon={<User />} label="Full Name" value={user.name} />
                  <InfoCard icon={<Mail />} label="Email Address" value={user.email} />
                  <InfoCard icon={<Shield />} label="Account Type" value={user.role === 'ADMIN' ? 'Staff Member' : 'Customer'} />
                </div>
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div 
                key="orders"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h1 style={{ fontSize: '32px', marginBottom: '32px' }}>My <span className="gradient-text">Orders</span></h1>
                {loading ? (
                  <div style={{ padding: '60px', textAlign: 'center' }}>
                    <Loader2 className="animate-spin" size={32} color="var(--primary)" style={{ margin: '0 auto' }} />
                  </div>
                ) : orders.length === 0 ? (
                  <div style={{ padding: '80px', textAlign: 'center', background: 'var(--card-bg)', borderRadius: '24px', border: '1px solid var(--card-border)' }}>
                    <Package size={60} style={{ margin: '0 auto 24px', opacity: 0.1 }} />
                    <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>No orders yet</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Start shopping to see your purchase history here.</p>
                    <a href="/products" className="btn-primary">Browse Catalog</a>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {orders.map((order) => (
                      <div key={order.id} style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid var(--card-border)' }}>
                          <div>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Order ID</p>
                            <p style={{ fontWeight: '600' }}>#{order.id.slice(-8).toUpperCase()}</p>
                          </div>
                          <div style={{ textAlign: 'center' }}>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Date</p>
                            <p style={{ fontWeight: '600' }}>{new Date(order.createdAt).toLocaleDateString()}</p>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <span style={{ 
                              padding: '4px 12px', 
                              borderRadius: '8px', 
                              fontSize: '12px', 
                              fontWeight: 'bold',
                              background: 'rgba(16, 185, 129, 0.1)',
                              color: '#10b981'
                            }}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '12px' }}>
                          {order.items.map((item) => (
                            <div key={item.id} style={{ display: 'flex', gap: '12px', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '16px', minWidth: '200px' }}>
                              <img src={item.product.image} style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                              <div>
                                <p style={{ fontSize: '14px', fontWeight: '500' }}>{item.product.name}</p>
                                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Qty: {item.quantity}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
                          <p style={{ fontWeight: 'bold', fontSize: '18px' }}>Total: ₹{order.total.toLocaleString('en-IN')}</p>
                          <button 
                            onClick={() => setSelectedOrder(order)}
                            className="btn-secondary" 
                            style={{ padding: '8px 16px', borderRadius: '10px', fontSize: '14px' }}
                          >
                            Track Order
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'cart' && (
              <motion.div 
                key="cart"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h1 style={{ fontSize: '32px', marginBottom: '32px' }}>My <span className="gradient-text">Cart</span></h1>
                {count === 0 ? (
                  <div style={{ padding: '80px', textAlign: 'center', background: 'var(--card-bg)', borderRadius: '24px', border: '1px solid var(--card-border)' }}>
                    <ShoppingCart size={60} style={{ margin: '0 auto 24px', opacity: 0.1 }} />
                    <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>Cart is empty</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Looks like you haven't added anything to your cart yet.</p>
                    <a href="/products" className="btn-primary">Browse Catalog</a>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {cart.map((item) => (
                      <div key={item.id} style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <img src={item.image} style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }} />
                        <div style={{ flex: 1 }}>
                          <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>{item.name}</h3>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              style={{ width: '24px', height: '24px', borderRadius: '6px', border: '1px solid var(--card-border)', background: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <Minus size={12} />
                            </button>
                            <span style={{ fontWeight: '600', fontSize: '16px' }}>{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              style={{ width: '24px', height: '24px', borderRadius: '6px', border: '1px solid var(--card-border)', background: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <p style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                          <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#ff4b4b', cursor: 'pointer', fontSize: '14px' }}>Remove</button>
                        </div>
                      </div>
                    ))}
                    <div style={{ marginTop: '20px', padding: '32px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Subtotal</p>
                        <p style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{total.toLocaleString('en-IN')}</p>
                      </div>
                      <a href="/cart" className="btn-primary">Go to Checkout</a>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>

      {/* Order Tracking Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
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
                maxWidth: '600px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', marginBottom: '4px' }}>Track <span className="gradient-text">Order</span></h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Order #{selectedOrder.id.slice(-8).toUpperCase()}</p>
                </div>
                <button onClick={() => setSelectedOrder(null)} style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={24} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', position: 'relative', paddingLeft: '20px' }}>
                <div style={{ position: 'absolute', left: '39px', top: '20px', bottom: '20px', width: '2px', background: 'var(--card-border)' }}></div>
                
                <TrackingStep 
                  active={true} 
                  completed={true} 
                  icon={<Box size={20} />} 
                  title="Order Placed" 
                  date={new Date(selectedOrder.createdAt).toLocaleString()} 
                  description="We have received your order and it's being processed."
                />
                
                <TrackingStep 
                  active={selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED'} 
                  completed={selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED'} 
                  icon={<Truck size={20} />} 
                  title="Shipped" 
                  date="Expected within 2-3 days" 
                  description="Your package is on its way to your destination."
                />

                <TrackingStep 
                  active={selectedOrder.status === 'DELIVERED'} 
                  completed={selectedOrder.status === 'DELIVERED'} 
                  icon={<Home size={20} />} 
                  title="Delivered" 
                  date="Scheduled for delivery" 
                  description="Package has arrived at your local delivery hub."
                />
              </div>

              <div style={{ marginTop: '48px', padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid var(--card-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Status</span>
                  <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{selectedOrder.status}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Total Amount</span>
                  <span style={{ fontWeight: 'bold' }}>₹{selectedOrder.total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  )
}


function NavButton({ active, onClick, icon, label }) {
  return (
    <button 
      onClick={onClick}
      style={{ 
        width: '100%', 
        padding: '12px 16px', 
        borderRadius: '12px', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px', 
        background: active ? 'rgba(110, 89, 255, 0.1)' : 'transparent',
        color: active ? 'var(--primary)' : 'var(--text-muted)',
        border: 'none',
        cursor: 'pointer',
        fontSize: '15px',
        fontWeight: active ? '600' : '400',
        transition: 'all 0.2s ease'
      }}
    >
      {icon} {label}
    </button>
  )
}

function InfoCard({ icon, label, value }) {
  return (
    <div style={{ 
      padding: '24px', 
      background: 'var(--card-bg)', 
      borderRadius: '20px', 
      border: '1px solid var(--card-border)',
      display: 'flex',
      alignItems: 'center',
      gap: '20px'
    }}>
      <div style={{ color: 'var(--text-muted)' }}>{icon}</div>
      <div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>{label}</div>
        <div style={{ fontSize: '18px', fontWeight: '600' }}>{value}</div>
      </div>
    </div>
  )
}

function TrackingStep({ active, completed, icon, title, date, description }) {
  return (
    <div style={{ display: 'flex', gap: '24px', opacity: active ? 1 : 0.3 }}>
      <div style={{ 
        width: '40px', 
        height: '40px', 
        borderRadius: '50%', 
        background: completed ? 'var(--primary)' : 'var(--card-bg)', 
        border: '2px solid',
        borderColor: completed ? 'var(--primary)' : 'var(--card-border)',
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        zIndex: 2,
        color: completed ? 'white' : 'var(--text-muted)'
      }}>
        {completed ? <CheckCircle size={20} /> : icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>{title}</h3>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{date}</span>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.5' }}>{description}</p>
      </div>
    </div>
  )
}

