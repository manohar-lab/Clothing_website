import express from 'express'
import { createOrder, getOrders, getOrderById, processPayment } from '../controllers/orderController.js'

const router = express.Router()

router.post('/create', createOrder)
router.get('/:userId', getOrders)
router.get('/:userId/:orderId', getOrderById)
router.post('/payment', processPayment)

export default router
