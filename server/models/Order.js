import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    price: Number,
    quantity: Number,
    image: String,
  }],
  totalAmount: { type: Number, required: true },
  shippingAddress: {
    fullName: String,
    address: String,
    city: String,
    pincode: String,
    phone: String,
  },
  status: { type: String, default: 'placed', enum: ['placed', 'processing', 'shipped', 'delivered'] },
  paymentMethod: { type: String, default: 'mock' },
}, { timestamps: true })

export default mongoose.model('Order', orderSchema)