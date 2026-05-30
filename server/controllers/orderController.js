import Order from '../models/Order.js'
import User from '../models/User.js'

export const placeOrder = async (req, res) => {
  try {
    const { items, totalAmount, shippingAddress } = req.body

    if (!items || items.length === 0)
      return res.status(400).json({ message: 'No items in order' })

    const order = await Order.create({
      user: req.user.id,
      items,
      totalAmount,
      shippingAddress,
    })

    // clear cart after order
    const user = await User.findById(req.user.id)
    user.cart = []
    await user.save()

    res.status(201).json(order)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: 'Order not found' })
    if (order.user.toString() !== req.user.id)
      return res.status(401).json({ message: 'Not authorized' })

    res.json(order)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}