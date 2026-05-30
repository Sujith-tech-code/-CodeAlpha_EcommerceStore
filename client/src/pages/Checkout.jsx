import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import toast from 'react-hot-toast'

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ fullName: '', address: '', city: '', pincode: '', phone: '' })

  const handleOrder = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const items = cart.map(item => ({
        product: item.product._id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.image,
      }))
      await api.post('/orders', { items, totalAmount: cartTotal, shippingAddress: form })
      await clearCart()
      toast.success('Order placed successfully!')
      navigate('/orders')
    } catch {
      toast.error('Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Checkout</h2>
      <div style={styles.layout}>
        <div style={styles.formBox}>
          <h3 style={styles.subtitle}>Shipping Address</h3>
          <form onSubmit={handleOrder} style={styles.form}>
            {['fullName', 'address', 'city', 'pincode', 'phone'].map(field => (
              <input key={field} style={styles.input} placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} required />
            ))}
            <div style={styles.mockPayment}>
              <h3 style={styles.subtitle}>Payment</h3>
              <div style={styles.mockCard}>
                <span>💳</span>
                <span>Mock Payment — No real transaction</span>
              </div>
            </div>
            <button style={styles.btn} type="submit" disabled={loading}>
              {loading ? 'Placing Order...' : `Place Order — ₹${cartTotal.toLocaleString()}`}
            </button>
          </form>
        </div>
        <div style={styles.summary}>
          <h3 style={styles.subtitle}>Order Items ({cart.length})</h3>
          {cart.map(item => (
            <div key={item.product._id} style={styles.item}>
              <img src={item.product.image} alt={item.product.name} style={styles.img} />
              <div>
                <p style={styles.itemName}>{item.product.name}</p>
                <p style={styles.itemPrice}>₹{item.product.price.toLocaleString()} × {item.quantity}</p>
              </div>
              <span style={styles.itemTotal}>₹{(item.product.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <hr />
          <div style={styles.total}><span>Total</span><span>₹{cartTotal.toLocaleString()}</span></div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '2rem', maxWidth: '1100px', margin: '0 auto' },
  title: { color: '#1a1a2e', marginBottom: '1.5rem' },
  layout: { display: 'flex', gap: '2rem', flexWrap: 'wrap' },
  formBox: { flex: 1, background: '#fff', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  subtitle: { color: '#1a1a2e', marginBottom: '1rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  input: { padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', outline: 'none' },
  mockPayment: { marginTop: '0.5rem' },
  mockCard: { display: 'flex', gap: '0.8rem', alignItems: 'center', background: '#f5f5f5', padding: '1rem', borderRadius: '8px', color: '#555', border: '1px dashed #ddd' },
  btn: { background: '#e94560', color: '#fff', border: 'none', padding: '1rem', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer', fontWeight: '600' },
  summary: { width: '350px', background: '#fff', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', height: 'fit-content' },
  item: { display: 'flex', gap: '0.8rem', alignItems: 'center', marginBottom: '0.8rem' },
  img: { width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px' },
  itemName: { fontSize: '0.9rem', fontWeight: '600', color: '#1a1a2e', margin: 0 },
  itemPrice: { fontSize: '0.8rem', color: '#888', margin: 0 },
  itemTotal: { marginLeft: 'auto', fontWeight: '600', color: '#e94560' },
  total: { display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.1rem', color: '#1a1a2e', marginTop: '0.5rem' },
}

export default Checkout