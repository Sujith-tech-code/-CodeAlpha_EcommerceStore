import { useEffect, useState } from 'react'
import api from '../api/axios'

const statusColors = { placed: '#f0ad4e', processing: '#5bc0de', shipped: '#0275d8', delivered: '#5cb85c' }

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/orders')
      .then(res => setOrders(res.data))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p style={styles.center}>Loading orders...</p>

  if (orders.length === 0) return (
    <div style={styles.center}>
      <h2>No orders yet</h2>
      <p>Start shopping to see your orders here.</p>
    </div>
  )

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>My Orders</h2>
      <div style={styles.list}>
        {orders.map(order => (
          <div key={order._id} style={styles.card}>
            <div style={styles.header}>
              <div>
                <p style={styles.orderId}>Order #{order._id.slice(-8).toUpperCase()}</p>
                <p style={styles.date}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              <span style={{ ...styles.status, background: statusColors[order.status] }}>{order.status}</span>
            </div>
            <div style={styles.items}>
              {order.items.map((item, i) => (
                <div key={i} style={styles.item}>
                  <img src={item.image} alt={item.name} style={styles.img} />
                  <div>
                    <p style={styles.itemName}>{item.name}</p>
                    <p style={styles.itemMeta}>₹{item.price.toLocaleString()} × {item.quantity}</p>
                  </div>
                  <span style={styles.itemTotal}>₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div style={styles.footer}>
              <span style={styles.address}>📍 {order.shippingAddress.city}, {order.shippingAddress.pincode}</span>
              <span style={styles.total}>Total: ₹{order.totalAmount.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '2rem', maxWidth: '900px', margin: '0 auto' },
  title: { color: '#1a1a2e', marginBottom: '1.5rem' },
  list: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  card: { background: '#fff', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' },
  orderId: { fontWeight: '700', color: '#1a1a2e', margin: 0 },
  date: { color: '#888', fontSize: '0.85rem', margin: '0.2rem 0 0' },
  status: { color: '#fff', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600', textTransform: 'capitalize' },
  items: { display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1rem' },
  item: { display: 'flex', gap: '0.8rem', alignItems: 'center' },
  img: { width: '55px', height: '55px', objectFit: 'cover', borderRadius: '6px' },
  itemName: { fontWeight: '600', color: '#1a1a2e', margin: 0, fontSize: '0.9rem' },
  itemMeta: { color: '#888', fontSize: '0.8rem', margin: 0 },
  itemTotal: { marginLeft: 'auto', fontWeight: '600', color: '#e94560' },
  footer: { display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #eee', paddingTop: '0.8rem' },
  address: { color: '#888', fontSize: '0.85rem' },
  total: { fontWeight: 'bold', color: '#1a1a2e' },
  center: { textAlign: 'center', padding: '3rem', color: '#888' },
}

export default Orders