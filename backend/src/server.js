import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import productRoutes from './routes/products.js'
import userRoutes from './routes/users.js'
import cartRoutes from './routes/cart.js'
import orderRoutes from './routes/orders.js'
import adminRoutes from './routes/admin.js'
import aiRoutes from './routes/ai.js'
import wishlistRoutes from './routes/wishlist.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(express.json({ limit: '10mb' }))
app.use(cors())

// Routes
app.use('/products', productRoutes)
app.use('/users', userRoutes)
app.use('/cart', cartRoutes)
app.use('/orders', orderRoutes)
app.use('/admin', adminRoutes)
app.use('/ai', aiRoutes)
app.use('/wishlist', wishlistRoutes)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal Server Error' })
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
