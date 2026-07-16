import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

const WishlistPage = ({ showToast }) => {
  const [wishlist, setWishlist] = useState([])
  const { addToCart } = useCart()

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('wishlist') || '[]')
    setWishlist(saved)
  }, [])

  const removeItem = (productId) => {
    const updated = wishlist.filter(w => w.id !== productId)
    setWishlist(updated)
    localStorage.setItem('wishlist', JSON.stringify(updated))
    showToast('Removed from wishlist', 'success')
  }

  const moveToCart = (item) => {
    addToCart(item, 1, item.sizes?.[0] || 'M', item.colors?.[0] || 'Black')
    removeItem(item.id)
    showToast(`${item.name} moved to cart!`, 'success')
  }

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Wishlist</h1>
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">Your wishlist is empty</p>
          <Link to="/products" className="inline-block bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 rounded-lg font-bold hover:opacity-90">Start Shopping</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Wishlist ({wishlist.length})</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map(item => (
          <div key={item.id} className="bg-white dark:bg-dark-secondary rounded-lg shadow-subtle overflow-hidden group">
            <Link to={`/product/${item.id}`}>
              <div className="w-full h-64 overflow-hidden bg-gray-100 dark:bg-gray-700">
                <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
            </Link>
            <div className="p-4">
              <h3 className="font-bold text-gray-900 dark:text-white text-sm">{item.name}</h3>
              <div className="flex items-center justify-between mt-2">
                <p className="text-lg font-bold text-gray-900 dark:text-white">${item.price?.toFixed(2)}</p>
                {item.discount > 0 && (
                  <span className="text-xs bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full font-bold">{item.discount}% OFF</span>
                )}
              </div>
              {!item.inStock && <p className="text-xs text-red-500 font-bold mt-1">OUT OF STOCK — We'll notify you!</p>}
              <div className="flex gap-2 mt-3">
                <button onClick={() => moveToCart(item)} disabled={!item.inStock}
                  className="flex-1 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-bold text-sm hover:opacity-90 disabled:opacity-50">
                  Move to Cart
                </button>
                <button onClick={() => removeItem(item.id)} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10">
                  <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WishlistPage
