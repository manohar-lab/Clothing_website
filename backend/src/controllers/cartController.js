import { v4 as uuidv4 } from 'uuid'

const carts = new Map()

export const addToCart = (req, res) => {
  const { userId, productId, quantity, size, color, price } = req.body

  if (!userId || !productId || !quantity) {
    return res.status(400).json({ success: false, message: 'Missing required fields' })
  }

  if (!carts.has(userId)) {
    carts.set(userId, [])
  }

  const userCart = carts.get(userId)
  const existingItem = userCart.find(item => item.productId === productId && item.size === size)

  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    userCart.push({
      id: uuidv4(),
      productId,
      quantity,
      size,
      color,
      price
    })
  }

  res.json({ success: true, message: 'Added to cart', cart: userCart })
}

export const getCart = (req, res) => {
  const { userId } = req.params
  const userCart = carts.get(userId) || []

  res.json({ success: true, data: userCart, total: userCart.length })
}

export const removeFromCart = (req, res) => {
  const { itemId } = req.params
  const { userId } = req.body

  if (!userId) {
    return res.status(400).json({ success: false, message: 'User ID is required' })
  }

  if (!carts.has(userId)) {
    return res.status(404).json({ success: false, message: 'Cart not found' })
  }

  const userCart = carts.get(userId)
  const index = userCart.findIndex(item => item.id === itemId)

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Item not found in cart' })
  }

  userCart.splice(index, 1)

  res.json({ success: true, message: 'Item removed from cart', cart: userCart })
}

export const updateCartItem = (req, res) => {
  const { itemId } = req.params
  const { userId, quantity } = req.body

  if (!userId) {
    return res.status(400).json({ success: false, message: 'User ID is required' })
  }

  if (!carts.has(userId)) {
    return res.status(404).json({ success: false, message: 'Cart not found' })
  }

  const userCart = carts.get(userId)
  const item = userCart.find(i => i.id === itemId)

  if (!item) {
    return res.status(404).json({ success: false, message: 'Item not found' })
  }

  if (quantity && quantity > 0) {
    item.quantity = quantity
  }

  res.json({ success: true, message: 'Cart updated', cart: userCart })
}
