import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Product from './models/Product.js'

dotenv.config()

const products = [
  // Electronics
  { name: 'Wireless Bluetooth Earbuds', description: 'True wireless earbuds with active noise cancellation and 24hr battery life.', price: 1999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500', stock: 50 },
  { name: 'Mechanical Keyboard', description: 'RGB backlit mechanical keyboard with blue switches, perfect for gaming and typing.', price: 3499, category: 'Electronics', image: 'https://images.unsplash.com/photo-1601445638532-3c6f6c3aa1d6?w=500', stock: 30 },
  { name: 'USB-C Hub 7-in-1', description: 'Multiport adapter with HDMI, USB 3.0, SD card reader and PD charging.', price: 1299, category: 'Electronics', image: 'https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=500', stock: 40 },
  { name: 'Portable Power Bank 20000mAh', description: 'Fast charging power bank with dual USB output and LED indicator.', price: 1599, category: 'Electronics', image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500', stock: 60 },
  { name: 'Smart LED Desk Lamp', description: 'Touch control desk lamp with adjustable brightness and USB charging port.', price: 899, category: 'Electronics', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500', stock: 35 },
  { name: 'Webcam 1080p HD', description: 'Full HD webcam with built-in microphone, perfect for video calls and streaming.', price: 2199, category: 'Electronics', image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=500', stock: 25 },
  { name: 'Wireless Mouse', description: 'Ergonomic wireless mouse with silent click and long battery life.', price: 799, category: 'Electronics', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500', stock: 70 },

  // Clothing
  { name: 'Classic White T-Shirt', description: 'Premium 100% cotton unisex t-shirt, comfortable for everyday wear.', price: 399, category: 'Clothing', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', stock: 100 },
  { name: 'Slim Fit Chinos', description: 'Stretchable slim fit chinos available in multiple colors, perfect for casual and formal occasions.', price: 1299, category: 'Clothing', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500', stock: 60 },
  { name: 'Hoodie Sweatshirt', description: 'Warm fleece hoodie with kangaroo pocket, ideal for winters.', price: 999, category: 'Clothing', image:'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?w=500', stock: 80 },
  { name: 'Running Shoes', description: 'Lightweight breathable running shoes with cushioned sole for maximum comfort.', price: 2499, category: 'Clothing', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', stock: 45 },
  { name: 'Denim Jacket', description: 'Classic denim jacket with button closure, a wardrobe essential.', price: 1799, category: 'Clothing', image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500', stock: 40 },
  { name: 'Sports Cap', description: 'Adjustable sports cap with UV protection, suitable for outdoor activities.', price: 299, category: 'Clothing', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500', stock: 90 },

  // Books
  { name: 'The Pragmatic Programmer', description: 'A must-read for every software developer. Timeless advice on writing clean and maintainable code.', price: 699, category: 'Books', image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500', stock: 30 },
  { name: 'Clean Code', description: 'Robert C. Martin\'s classic guide to writing readable and efficient code.', price: 599, category: 'Books', image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500', stock: 25 },
  { name: 'Atomic Habits', description: 'James Clear\'s bestselling book on building good habits and breaking bad ones.', price: 449, category: 'Books', image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500', stock: 50 },
  { name: 'Deep Work', description: 'Cal Newport\'s guide to focused success in a distracted world.', price: 399, category: 'Books', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500', stock: 35 },
  { name: 'You Don\'t Know JS', description: 'A deep dive into JavaScript internals, closures, prototypes, and async.', price: 549, category: 'Books', image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500', stock: 20 },

  // Home & Kitchen
  { name: 'Stainless Steel Water Bottle', description: 'Double-wall insulated bottle keeps drinks cold 24hrs and hot 12hrs.', price: 599, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500', stock: 80 },
  { name: 'Ceramic Coffee Mug Set', description: 'Set of 4 minimalist ceramic mugs, microwave and dishwasher safe.', price: 799, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500', stock: 55 },
  { name: 'Bamboo Cutting Board', description: 'Eco-friendly bamboo cutting board with juice groove, ideal for kitchen use.', price: 499, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=500', stock: 40 },
  { name: 'Non-stick Frying Pan', description: '24cm non-stick frying pan with heat-resistant handle, suitable for all cooktops.', price: 1099, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500', stock: 30 },
  { name: 'Electric Kettle 1.5L', description: 'Fast boiling electric kettle with auto shut-off and boil-dry protection.', price: 999, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500', stock: 45 },
  { name: 'Wall Clock Minimalist', description: 'Silent sweep wall clock with modern minimalist design, battery operated.', price: 699, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500', stock: 25 },

  // Sports
 { name: 'Yoga Mat 6mm', description: 'Non-slip TPE yoga mat with alignment lines, includes carrying strap.', price: 799, category: 'Sports', image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=500', stock: 60 },

{ name: 'Gym Gloves', description: 'Anti-slip gym gloves with wrist support, breathable mesh back.', price: 449, category: 'Sports', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500', stock: 50 },
{ name: 'Resistance Bands Set', description: 'Set of 5 resistance bands for full body workout, suitable for all fitness levels.', price: 499, category: 'Sports', image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500', stock: 75 },
  { name: 'Skipping Rope', description: 'Adjustable steel wire skipping rope with foam handles for cardio workouts.', price: 299, category: 'Sports', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500', stock: 90 },
  { name: 'Dumbbells 5kg Pair', description: 'Rubber coated hex dumbbells, anti-roll design, ideal for home workouts.', price: 1499, category: 'Sports', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500', stock: 30 },
  { name: 'Sports Water Bottle 1L', description: 'BPA-free sports bottle with straw lid, perfect for gym and outdoor use.', price: 349, category: 'Sports', image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500', stock: 85 },
 { name: 'Yoga Mat 6mm', description: 'Non-slip TPE yoga mat with alignment lines, includes carrying strap.', price: 799, category: 'Sports', image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=500', stock: 60 },
]

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected')

    await Product.deleteMany()
    console.log('Existing products cleared')

    await Product.insertMany(products)
    console.log(`${products.length} products seeded successfully`)

    process.exit(0)
  } catch (err) {
    console.error(err)
    process.exit(1)
  }
}

seed() 