import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { user } = useAuth()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(() => toast.error('Product not found'))
      .finally(() => setLoading(false))
  }, [id])

  const handleAddToCart = async () => {
    if (!user) { toast.error('Please login first'); navigate('/login'); return }
    try {
      await addToCart(product._id, qty)
      toast.success('Added to cart!')
    } catch {
      toast.error('Failed to add to cart')
    }
  }

  if (loading) return <p style={styles.center}>Loading...</p>
  if (!product) return <p style={styles.center}>Product not found.</p>

  return (
    <div style={styles.container}>
      <button onClick={() => navigate(-1)} style={styles.back}>← Back</button>
      <div style={styles.card}>
        <img src={product.image} alt={product.name} style={styles.img} />
        <div style={styles.info}>
          <span style={styles.category}>{product.category}</span>
          <h1 style={styles.name}>{product.name}</h1>
          <p style={styles.desc}>{product.description}</p>
          <p style={styles.price}>₹{product.price.toLocaleString()}</p>
          <p style={styles.stock}>
            {product.stock > 0 ? `✅ In Stock (${product.stock} left)` : '❌ Out of Stock'}
          </p>
          <div style={styles.qtyRow}>
            <label style={styles.label}>Quantity:</label>
            <button style={styles.qtyBtn} onClick={() => setQty(q => Math.max(1, q - 1))}>-</button>
            <span style={styles.qty}>{qty}</span>
            <button style={styles.qtyBtn} onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
          </div>
          <button style={styles.btn} onClick={handleAddToCart} disabled={product.stock === 0}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '2rem', maxWidth: '1000px', margin: '0 auto' },
  back: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#e94560', marginBottom: '1rem' },
  card: { display: 'flex', gap: '2rem', background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', flexWrap: 'wrap' },
  img: { width: '100%', maxWidth: '450px', height: '400px', objectFit: 'cover' },
  info: { padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.8rem' },
  category: { fontSize: '0.8rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' },
  name: { fontSize: '1.8rem', color: '#1a1a2e', margin: 0 },
  desc: { color: '#555', lineHeight: '1.6' },
  price: { fontSize: '2rem', fontWeight: 'bold', color: '#e94560', margin: 0 },
  stock: { fontSize: '0.9rem', color: '#555' },
  qtyRow: { display: 'flex', alignItems: 'center', gap: '0.8rem' },
  label: { fontWeight: '600', color: '#1a1a2e' },
  qtyBtn: { background: '#1a1a2e', color: '#fff', border: 'none', width: '30px', height: '30px', borderRadius: '6px', cursor: 'pointer', fontSize: '1.1rem' },
  qty: { fontSize: '1.1rem', fontWeight: '600', minWidth: '20px', textAlign: 'center' },
  btn: { background: '#e94560', color: '#fff', border: 'none', padding: '1rem', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer', fontWeight: '600', marginTop: '0.5rem' },
  center: { textAlign: 'center', padding: '3rem', color: '#888' },
}

export default ProductDetail