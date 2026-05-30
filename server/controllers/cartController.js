import User from '../models/User.js'

export const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('cart.product')
    res.json(user.cart || [])
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body
    const user = await User.findById(req.user.id)

    const existingItem = user.cart.find(item => item.product.toString() === productId)
    if (existingItem) {
      existingItem.quantity += quantity || 1
    } else {
      user.cart.push({ product: productId, quantity: quantity || 1 })
    }

    await user.save()
    await user.populate('cart.product')
    res.json(user.cart)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body
    const user = await User.findById(req.user.id)

    const item = user.cart.find(item => item.product.toString() === productId)
    if (!item) return res.status(404).json({ message: 'Item not found in cart' })

    if (quantity <= 0) {
      user.cart = user.cart.filter(item => item.product.toString() !== productId)
    } else {
      item.quantity = quantity
    }

    await user.save()
    await user.populate('cart.product')
    res.json(user.cart)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params
    const user = await User.findById(req.user.id)

    user.cart = user.cart.filter(item => item.product.toString() !== productId)
    await user.save()
    await user.populate('cart.product')
    res.json(user.cart)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const clearCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    user.cart = []
    await user.save()
    res.json({ message: 'Cart cleared' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}