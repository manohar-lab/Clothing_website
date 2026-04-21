import express from 'express'
import { addToCart, getCart, removeFromCart, updateCartItem } from '../controllers/cartController.js'

const router = express.Router()

router.post('/add', addToCart)
router.get('/:userId', getCart)
router.delete('/remove/:itemId', removeFromCart)
router.put('/update/:itemId', updateCartItem)

export default router
