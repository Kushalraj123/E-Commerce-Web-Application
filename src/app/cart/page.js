'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, ArrowRight, ShoppingBag, CheckCircle, Loader2, CreditCard, Banknote, ArrowLeft, Plus, Minus } from 'lucide-react'
import { useCart } from '@/components/CartContext'
import { getSession } from '@/lib/auth'

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, total, count } = useCart()

  const [step, setStep] = useState(1) // 1: Review, 2: Payment, 2.5: QR, 2.6: COD Confirm, 3: Success
  const [paymentMethod, setPaymentMethod] = useState('online')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleGoToPayment = () => {
    const user = getSession()
    if (!user) {
      window.location.href = '/login'
      return
    }
    setStep(2)
  }

  const handleNextStep = () => {
    if (paymentMethod === 'online') {
      setStep(2.5)
    } else {
      setStep(2.6)
    }
  }

  const handlePlaceOrder = async () => {
    const user = getSession()
    if (!user) {
      window.location.href = '/login'
      return
    }

    setIsProcessing(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          items: cart,
          total: total,
          status: 'PENDING'
        })
      })

      if (res.ok) {
        setIsProcessing(false)
        setStep(3)
        clearCart()
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to place order')
        setIsProcessing(false)
      }
    } catch (error) {
      console.error('Order Error:', error)
      alert('An error occurred while placing your order.')
      setIsProcessing(false)
    }
  }


  if (step === 3) {
    return (
      <main className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ padding: '80px 0' }}
        >
          <div style={{ width: '80px', height: '80px', background: '#10b981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <CheckCircle size={48} color="white" />
          </div>
          <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>Order <span className="gradient-text">Confirmed!</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '18px', marginBottom: '12px' }}>Payment Method: <strong>{paymentMethod === 'online' ? 'Online Payment' : 'Cash on Delivery'}</strong></p>
          
          <p style={{ color: 'var(--text-muted)', fontSize: '18px', marginBottom: '40px' }}>Thank you for your purchase. Your masterpiece is on its way.</p>

          <a href="/products" className="btn-primary">Continue Shopping</a>
        </motion.div>
      </main>
    )
  }

  if (count === 0 && step !== 3) {
    return (
      <main className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <div style={{ padding: '80px 0' }}>
          <ShoppingBag size={80} style={{ marginBottom: '24px', opacity: 0.1 }} />
          <h1 style={{ fontSize: '32px', marginBottom: '16px' }}>Your cart is <span className="gradient-text">empty</span></h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Explore our catalog to find your next masterpiece.</p>
          <a href="/products" className="btn-primary">Browse Products</a>
        </div>
      </main>
    )
  }

  return (
    <main className="container" style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '48px' }}>
        {(step === 2 || step === 2.5 || step === 2.6) && (
          <button onClick={() => setStep(step > 2 ? 2 : 1)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <ArrowLeft size={24} />
          </button>
        )}
        <h1 style={{ fontSize: '48px' }}>
          {step === 1 ? <>Your <span className="gradient-text">Cart</span></> : 
           step === 2 ? <>Payment <span className="gradient-text">Details</span></> :
           step === 2.5 ? <>Scan <span className="gradient-text">& Pay</span></> :
           <>Confirm <span className="gradient-text">Order</span></>}
        </h1>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: (step === 2.5 || step === 2.6) ? '1fr' : '1fr 350px', gap: '48px' }}>
        {/* Left Side */}
        <div style={{ maxWidth: (step === 2.5 || step === 2.6) ? '600px' : 'none', margin: (step === 2.5 || step === 2.6) ? '0 auto' : '0' }}>
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
              >
                {cart.map((item) => (
                  <div 
                    key={item.id}
                    style={{ 
                      background: 'var(--card-bg)', 
                      border: '1px solid var(--card-border)', 
                      borderRadius: '20px', 
                      padding: '24px',
                      display: 'flex',
                      gap: '24px',
                      alignItems: 'center'
                    }}
                  >
                    <div style={{ width: '100px', height: '100px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', overflow: 'hidden' }}>
                      <img 
                        src={item.image || '/placeholder.png'} 
                        alt={item.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => { e.target.src = '/placeholder.png' }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>{item.name}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          style={{ width: '32px', height: '32px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ fontWeight: '600', fontSize: '18px', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          style={{ width: '32px', height: '32px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        style={{ color: '#ff4b4b', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        <Trash2 size={16} /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : step === 2 ? (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
              >
                <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Choose Payment Method</h2>
                
                <div 
                  onClick={() => setPaymentMethod('online')}
                  style={{ 
                    padding: '24px', 
                    borderRadius: '20px', 
                    border: `2px solid ${paymentMethod === 'online' ? 'var(--primary)' : 'var(--card-border)'}`,
                    background: 'var(--card-bg)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ width: '48px', height: '48px', background: 'rgba(110, 89, 255, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <CreditCard color="var(--primary)" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', fontSize: '18px' }}>Online Payment</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Pay securely with Card, UPI, or Scan QR</div>
                    </div>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {paymentMethod === 'online' && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }}></div>}
                    </div>
                  </div>
                </div>

                <div 
                  onClick={() => setPaymentMethod('cod')}
                  style={{ 
                    padding: '24px', 
                    borderRadius: '20px', 
                    border: `2px solid ${paymentMethod === 'cod' ? 'var(--primary)' : 'var(--card-border)'}`,
                    background: 'var(--card-bg)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ width: '48px', height: '48px', background: 'rgba(110, 89, 255, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Banknote color="var(--primary)" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '600', fontSize: '18px' }}>Cash on Delivery</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Pay with cash when your order arrives</div>
                  </div>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {paymentMethod === 'cod' && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }}></div>}
                  </div>
                </div>
              </motion.div>
            ) : step === 2.5 ? (
              <motion.div 
                key="step2.5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '32px', padding: '48px' }}
              >
                <div style={{ background: 'white', padding: '16px', borderRadius: '24px', display: 'inline-block', marginBottom: '24px', boxShadow: '0 15px 35px rgba(0,0,0,0.3)' }}>
                  <img src="/payment_qr_code.png" alt="Payment QR Code" style={{ width: '240px', height: '240px', borderRadius: '12px' }} />
                </div>
                <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>Pay Now</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '16px', maxWidth: '350px', margin: '0 auto 32px' }}>
                  Scan the QR code with any UPI app to pay **₹{total.toLocaleString('en-IN')}**. 
                  Click "Confirm Payment" once you've completed the transaction.
                </p>
                
                <button 
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="btn-primary" 
                  style={{ width: '100%', maxWidth: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '16px', opacity: isProcessing ? 0.7 : 1 }}
                >
                  {isProcessing ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle size={20} />}
                  {isProcessing ? 'Verifying Payment...' : 'Confirm Payment'}
                </button>
              </motion.div>
            ) : (
              <motion.div 
                key="step2.6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '32px', padding: '48px' }}
              >
                <div style={{ width: '80px', height: '80px', background: 'rgba(110, 89, 255, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                  <Banknote size={40} color="var(--primary)" />
                </div>
                <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>COD Confirmation</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '16px', maxWidth: '350px', margin: '0 auto 32px' }}>
                  You have selected **Cash on Delivery**. Please confirm your order to proceed. 
                  Our executive will collect **₹{total.toLocaleString('en-IN')}** at the time of delivery.
                </p>
                
                <button 
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="btn-primary" 
                  style={{ width: '100%', maxWidth: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '16px', opacity: isProcessing ? 0.7 : 1 }}
                >
                  {isProcessing ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle size={20} />}
                  {isProcessing ? 'Confirming Order...' : 'Confirm Order'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side Summary */}
        {(step === 1 || step === 2) && (
          <aside style={{ 
            background: 'var(--card-bg)', 
            border: '1px solid var(--card-border)', 
            borderRadius: '24px', 
            padding: '32px',
            height: 'fit-content',
            position: 'sticky',
            top: '120px'
          }}>
            <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>Summary</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                <span style={{ color: '#10b981' }}>Free</span>
              </div>
              <div style={{ height: '1px', background: 'var(--card-border)', margin: '8px 0' }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: 'bold' }}>
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
            
            <button 
              onClick={step === 1 ? handleGoToPayment : handleNextStep}
              disabled={isProcessing}
              className="btn-primary" 
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '16px', opacity: isProcessing ? 0.7 : 1 }}
            >
              {isProcessing ? <Loader2 className="animate-spin" size={20} /> : (step === 1 ? <ArrowRight size={20} /> : <CheckCircle size={20} />)}
              {isProcessing ? 'Processing...' : (step === 1 ? 'Proceed to Payment' : (paymentMethod === 'online' ? 'Pay with QR' : 'Place Order'))}
            </button>
          </aside>
        )}
      </div>
    </main>
  )
}
