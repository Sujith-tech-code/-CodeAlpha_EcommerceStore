import { useEffect, useState } from 'react'
import api from '../api/axios'
import ProductCard from '../components/ProductCard'

const categories = ['All', 'Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports']

const Home = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const params = {}
        if (category !== 'All') params.category = category
        if (search) params.search = search
        const res = await api.get('/products', { params })
        setProducts(res.data)
      } catch {
        setProducts([])
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [category, search])

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Shop Everything You Need</h1>
        <p style={styles.heroSub}>Electronics, Clothing, Books, Sports & more</p>
        <input style={styles.search} type="text" placeholder="Search products..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div style={styles.categories}>
        {categories.map(cat => (
          <button key={cat} onClick={() => setCategory(cat)}
            style={{ ...styles.catBtn, ...(category === cat ? styles.catActive : {}) }}>
            {cat}
          </button>
        ))}
      </div>
      {loading ? (
        <p style={styles.loading}>Loading products...</p>
      ) : products.length === 0 ? (
        <p style={styles.loading}>No products found.</p>
      ) : (
        <div style={styles.grid}>
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  )
}

const styles = {
  container: { minHeight: '100vh', background: '#f5f5f5' },
  hero: { background: '#1a1a2e', color: '#fff', padding: '3rem 2rem', textAlign: 'center' },
  heroTitle: { fontSize: '2.2rem', margin: '0 0 0.5rem', color: '#fff' },
  heroSub: { color: '#aaa', marginBottom: '1.5rem' },
  search: { padding: '0.8rem 1.5rem', borderRadius: '25px', border: 'none', width: '100%', maxWidth: '500px', fontSize: '1rem', outline: 'none' },
  categories: { display: 'flex', gap: '0.8rem', padding: '1.5rem 2rem', flexWrap: 'wrap', background: '#fff', borderBottom: '1px solid #eee' },
  catBtn: { padding: '0.5rem 1.2rem', borderRadius: '20px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer', fontSize: '0.9rem', color: '#555' },
  catActive: { background: '#e94560', color: '#fff', border: '1px solid #e94560' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem', padding: '2rem' },
  loading: { textAlign: 'center', padding: '3rem', color: '#888', fontSize: '1.1rem' },
}

export default Home