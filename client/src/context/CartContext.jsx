import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios'
import { useAuth } from './AuthContext'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const { user } = useAuth()
  const [cart, setCart] = useState([])

  useEffect(() => {
    if (user) {
      api.get('/cart').then(res => setCart(res.data)).catch(() => setCart([]))
    } else {
      setCart([])
    }
  }, [user])

  const addToCart = async (productId, quantity = 1) => {
    const res = await api.post('/cart', { productId, quantity })
    setCart(res.data)
  }

  const updateItem = async (productId, quantity) => {
    const res = await api.put('/cart', { productId, quantity })
    setCart(res.data)
  }

  const removeItem = async (productId) => {
    const res = await api.delete(`/cart/${productId}`)
    setCart(res.data)
  }

  const clearCart = async () => {
    await api.delete('/cart/clear')
    setCart([])
  }

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)
  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, updateItem, removeItem, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)