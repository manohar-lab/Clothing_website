import express from 'express'
import { addProduct, updateProduct, deleteProduct, getAllOrders } from '../controllers/adminController.js'

const router = express.Router()

router.post('/products', addProduct)
router.put('/products/:id', updateProduct)
router.delete('/products/:id', deleteProduct)
router.get('/orders', getAllOrders)

export default router
