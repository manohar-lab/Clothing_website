import { v4 as uuidv4 } from 'uuid'

const orders = new Map()

export const createOrder = (req, res) => {
  const { userId, items, totalPrice, shippingAddress } = req.body

  if (!userId || !items || !totalPrice) {
    return res.status(400).json({ success: false, message: 'Missing required fields' })
  }

  const newOrder = {
    id: uuidv4(),
    userId,
    items,
    totalPrice,
    shippingAddress: shippingAddress || 'Not provided',
    status: 'pending',
    createdAt: new Date(),
    paymentStatus: 'completed'
  }

  if (!orders.has(userId)) {
    orders.set(userId, [])
  }

  orders.get(userId).push(newOrder)

  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    order: newOrder
  })
}

export const getOrders = (req, res) => {
  const { userId } = req.params
  const userOrders = orders.get(userId) || []

  res.json({ success: true, data: userOrders, count: userOrders.length })
}

export const getOrderById = (req, res) => {
  const { userId, orderId } = req.params
  const userOrders = orders.get(userId) || []
  const order = userOrders.find(o => o.id === orderId)

  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' })
  }

  res.json({ success: true, data: order })
}

export const processPayment = (req, res) => {
  const { orderId, cardNumber, expiryDate, cvv } = req.body

  if (!orderId || !cardNumber) {
    return res.status(400).json({ success: false, message: 'Missing payment details' })
  }

  // Simulate payment processing
  const isSuccess = Math.random() > 0.1 // 90% success rate for demo

  if (isSuccess) {
    res.json({
      success: true,
      message: 'Payment processed successfully',
      transactionId: uuidv4(),
      orderId
    })
  } else {
    res.status(402).json({
      success: false,
      message: 'Payment failed. Please try again.'
    })
  }
}
