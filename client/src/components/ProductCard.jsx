import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login to add to cart')
      navigate('/login')
      return
    }
    try {
      await addToCart(product._id)
      toast.success('Added to cart!')
    } catch {
      toast.error('Failed to add to cart')
    }
  }

  return (
    <div style={styles.card}>
      <Link to={`/product/${product._id}`}>
        <img src={product.image} alt={product.name} style={styles.img} />
      </Link>
      <div style={styles.body}>
        <span style={styles.category}>{product.category}</span>
        <Link to={`/product/${product._id}`} style={styles.name}>{product.name}</Link>
        <div style={styles.footer}>
          <span style={styles.price}>₹{product.price.toLocaleString()}</span>
          <button onClick={handleAddToCart} style={styles.btn}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  card: { background: '#fff', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', transition: 'transform 0.2s', cursor: 'pointer' },
  img: { width: '100%', height: '200px', objectFit: 'cover' },
  body: { padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  category: { fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px' },
  name: { fontWeight: '600', color: '#1a1a2e', textDecoration: 'none', fontSize: '0.95rem' },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' },
  price: { fontWeight: 'bold', color: '#e94560', fontSize: '1.1rem' },
  btn: { background: '#1a1a2e', color: '#fff', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' },
}

export default ProductCard