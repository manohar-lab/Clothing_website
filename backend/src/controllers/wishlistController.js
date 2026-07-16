import { v4 as uuidv4 } from 'uuid'

const wishlists = new Map()

export const addToWishlist = (req, res) => {
  const { userId, productId } = req.body
  if (!userId || !productId) return res.status(400).json({ success: false, message: 'Missing fields' })
  if (!wishlists.has(userId)) wishlists.set(userId, [])
  const list = wishlists.get(userId)
  if (list.find(i => i.productId === productId)) return res.json({ success: true, message: 'Already in wishlist', data: list })
  list.push({ id: uuidv4(), productId, addedAt: new Date() })
  res.json({ success: true, message: 'Added to wishlist', data: list })
}

export const getWishlist = (req, res) => {
  const { userId } = req.params
  res.json({ success: true, data: wishlists.get(userId) || [] })
}

export const removeFromWishlist = (req, res) => {
  const { userId } = req.body
  const { itemId } = req.params
  if (!wishlists.has(userId)) return res.status(404).json({ success: false, message: 'Wishlist not found' })
  const list = wishlists.get(userId)
  const idx = list.findIndex(i => i.id === itemId || i.productId === itemId)
  if (idx === -1) return res.status(404).json({ success: false, message: 'Item not found' })
  list.splice(idx, 1)
  res.json({ success: true, message: 'Removed from wishlist', data: list })
}
