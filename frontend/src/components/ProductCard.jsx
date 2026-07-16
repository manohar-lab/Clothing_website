import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

const ProductCard = ({ product, onQuickAdd }) => {
  const { addToCart } = useCart()
  const [showQuickAdd, setShowQuickAdd] = React.useState(false)
  const [selectedSize, setSelectedSize] = React.useState(product.sizes?.[0] || '')
  const [selectedColor, setSelectedColor] = React.useState(product.colors?.[0] || '')
  const [wishlisted, setWishlisted] = React.useState(false)

  React.useEffect(() => {
    const wl = JSON.parse(localStorage.getItem('wishlist') || '[]')
    setWishlisted(wl.some(w => w.id === product.id))
  }, [product.id])

  const handleQuickAdd = () => {
    if (selectedSize) {
      addToCart(product, 1, selectedSize, selectedColor)
      onQuickAdd?.(product.name)
      setShowQuickAdd(false)
    }
  }

  const toggleWishlist = (e) => {
    e.preventDefault(); e.stopPropagation()
    let wl = JSON.parse(localStorage.getItem('wishlist') || '[]')
    if (wishlisted) { wl = wl.filter(w => w.id !== product.id) }
    else { wl.push(product) }
    localStorage.setItem('wishlist', JSON.stringify(wl))
    setWishlisted(!wishlisted)
  }

  return (
    <div className="product-card">
      <div className="relative group bg-white dark:bg-dark-secondary rounded-lg overflow-hidden shadow-subtle">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
          {product.bestseller && <span className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-2.5 py-0.5 rounded-full text-xs font-bold">BESTSELLER</span>}
          {product.discount > 0 && <span className="bg-red-500 text-white px-2.5 py-0.5 rounded-full text-xs font-bold">{product.discount}% OFF</span>}
        </div>
        {!product.inStock && <div className="absolute top-3 right-3 bg-red-500 text-white px-2.5 py-0.5 rounded-full text-xs font-bold z-10">OUT OF STOCK</div>}

        {/* Wishlist */}
        <button onClick={toggleWishlist} className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/80 dark:bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform">
          {wishlisted ? <span className="text-red-500 text-sm">❤️</span> : <span className="text-gray-400 text-sm">🤍</span>}
        </button>

        {/* Image */}
        <Link to={`/product/${product.id}`}>
          <div className="w-full h-64 overflow-hidden bg-gray-100 dark:bg-gray-700">
            <img src={product.images?.[0]} alt={product.name} className="product-image w-full h-full object-cover" loading="lazy" />
          </div>
        </Link>

        {/* Quick Add */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          {showQuickAdd ? (
            <div className="bg-white dark:bg-dark-secondary rounded-lg p-4 w-5/6 space-y-3 glass-sm">
              <div className="space-y-2">
                <label className="text-xs font-bold">Size:</label>
                <select value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded text-sm">
                  {product.sizes?.map(size => <option key={size} value={size}>{size}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold">Color:</label>
                <select value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded text-sm">
                  {product.colors?.map(color => <option key={color} value={color}>{color}</option>)}
                </select>
              </div>
              <button onClick={handleQuickAdd} className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-2 rounded font-bold text-sm hover:opacity-90">Add to Cart</button>
            </div>
          ) : (
            <button onClick={() => setShowQuickAdd(true)} className="bg-white dark:bg-dark-secondary text-gray-900 dark:text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-gray-100 dark:hover:bg-gray-800">Quick Add</button>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="pt-4">
        {product.brand && <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{product.brand}</p>}
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-bold text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-300">{product.name}</h3>
        </Link>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <p className="text-lg font-bold text-gray-900 dark:text-white">${product.price.toFixed(2)}</p>
            {product.originalPrice > product.price && <p className="text-sm text-gray-400 line-through">${product.originalPrice?.toFixed(2)}</p>}
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-yellow-400 text-sm">★</span>
            <span className="text-xs text-gray-600 dark:text-gray-400">{product.rating} ({product.reviews})</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
