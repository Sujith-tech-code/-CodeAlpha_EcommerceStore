import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { cartCount } = useCart()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    toast.success('Logged out')
    navigate('/')
  }

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>🛒 ShopZone</Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        {user && (
          <>
            <Link to="/cart" style={styles.link}>Cart {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}</Link>
            <Link to="/orders" style={styles.link}>Orders</Link>
            <span style={styles.link}>Hi, {user.name.split(' ')[0]}</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        )}
        {!user && (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.btn}>Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', background: '#1a1a2e', color: '#fff', position: 'sticky', top: 0, zIndex: 100 },
  brand: { color: '#e94560', fontWeight: 'bold', fontSize: '1.4rem', textDecoration: 'none' },
  links: { display: 'flex', alignItems: 'center', gap: '1.2rem' },
  link: { color: '#fff', textDecoration: 'none', fontSize: '0.95rem' },
  btn: { background: '#e94560', color: '#fff', border: 'none', padding: '0.4rem 1rem', borderRadius: '6px', cursor: 'pointer', textDecoration: 'none', fontSize: '0.95rem' },
  badge: { background: '#e94560', color: '#fff', borderRadius: '50%', padding: '0 6px', fontSize: '0.75rem', marginLeft: '4px' },
}

export default Navbar