import { useCart } from '../context/CartContext'
import { useNavigate, Link } from 'react-router-dom'

const Cart = () => {
  const { cart, updateItem, removeItem, cartTotal } = useCart()
  const navigate = useNavigate()

  if (cart.length === 0) return (
    <div style={styles.empty}>
      <h2>Your cart is empty</h2>
      <Link to="/" style={styles.shopBtn}>Start Shopping</Link>
    </div>
  )

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Your Cart</h2>
      <div style={styles.layout}>
        <div style={styles.items}>
          {cart.map(item => (
            <div key={item.product._id} style={styles.item}>
              <img src={item.product.image} alt={item.product.name} style={styles.img} />
              <div style={styles.info}>
                <p style={styles.name}>{item.product.name}</p>
                <p style={styles.price}>₹{item.product.price.toLocaleString()}</p>
                <div style={styles.qtyRow}>
                  <button style={styles.qtyBtn} onClick={() => updateItem(item.product._id, item.quantity - 1)}>-</button>
                  <span style={styles.qty}>{item.quantity}</span>
                  <button style={styles.qtyBtn} onClick={() => updateItem(item.product._id, item.quantity + 1)}>+</button>
                </div>
              </div>
              <div style={styles.right}>
                <p style={styles.subtotal}>₹{(item.product.price * item.quantity).toLocaleString()}</p>
                <button style={styles.remove} onClick={() => removeItem(item.product._id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div style={styles.summary}>
          <h3 style={styles.summaryTitle}>Order Summary</h3>
          <div style={styles.summaryRow}><span>Items ({cart.length})</span><span>₹{cartTotal.toLocaleString()}</span></div>
          <div style={styles.summaryRow}><span>Delivery</span><span style={{ color: 'green' }}>FREE</span></div>
          <hr />
          <div style={{ ...styles.summaryRow, fontWeight: 'bold', fontSize: '1.1rem' }}>
            <span>Total</span><span>₹{cartTotal.toLocaleString()}</span>
          </div>
          <button style={styles.checkoutBtn} onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '2rem', maxWidth: '1100px', margin: '0 auto' },
  title: { color: '#1a1a2e', marginBottom: '1.5rem' },
  layout: { display: 'flex', gap: '2rem', flexWrap: 'wrap' },
  items: { flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' },
  item: { display: 'flex', gap: '1rem', background: '#fff', borderRadius: '10px', padding: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  img: { width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' },
  info: { flex: 1 },
  name: { fontWeight: '600', color: '#1a1a2e', margin: '0 0 0.3rem' },
  price: { color: '#888', margin: '0 0 0.5rem' },
  qtyRow: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  qtyBtn: { background: '#1a1a2e', color: '#fff', border: 'none', width: '26px', height: '26px', borderRadius: '4px', cursor: 'pointer' },
  qty: { fontWeight: '600', minWidth: '20px', textAlign: 'center' },
  right: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between' },
  subtotal: { fontWeight: 'bold', color: '#e94560', fontSize: '1.1rem' },
  remove: { background: 'none', border: 'none', color: '#e94560', cursor: 'pointer', fontSize: '0.85rem' },
  summary: { width: '300px', background: '#fff', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', height: 'fit-content' },
  summaryTitle: { color: '#1a1a2e', marginBottom: '1rem' },
  summaryRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem', color: '#555' },
  checkoutBtn: { width: '100%', background: '#e94560', color: '#fff', border: 'none', padding: '1rem', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer', fontWeight: '600', marginTop: '1rem' },
  empty: { textAlign: 'center', padding: '4rem', color: '#888' },
  shopBtn: { display: 'inline-block', marginTop: '1rem', background: '#e94560', color: '#fff', padding: '0.8rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: '600' },
}

export default Cart