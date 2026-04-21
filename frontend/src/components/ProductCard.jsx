import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

const ProductCard = ({ product, onQuickAdd }) => {
  const { addToCart } = useCart()
  const [showQuickAdd, setShowQuickAdd] = React.useState(false)
  const [selectedSize, setSelectedSize] = React.useState(product.sizes?.[0] || '')
  const [selectedColor, setSelectedColor] = React.useState(product.colors?.[0] || '')

  const handleQuickAdd = () => {
    if (selectedSize) {
      addToCart(product, 1, selectedSize, selectedColor)
      onQuickAdd?.(product.name)
      setShowQuickAdd(false)
    }
  }

  return (
    <div className="product-card">
      <div className="relative group bg-white dark:bg-dark-secondary rounded-lg overflow-hidden shadow-subtle">
        {/* Badge */}
        {product.bestseller && (
          <div className="absolute top-4 left-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-3 py-1 rounded-full text-xs font-bold z-10">
            BESTSELLER
          </div>
        )}

        {!product.inStock && (
          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold z-10">
            OUT OF STOCK
          </div>
        )}

        {/* Image */}
        <Link to={`/product/${product.id}`}>
          <div className="w-full h-64 overflow-hidden bg-gray-100 dark:bg-gray-700">
            <img
              src={product.images?.[0]}
              alt={product.name}
              className="product-image w-full h-full object-cover"
            />
          </div>
        </Link>

        {/* Quick Add Buttons */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          {showQuickAdd ? (
            <div className="bg-white dark:bg-dark-secondary rounded-lg p-4 w-5/6 space-y-3 glass-sm">
              <div className="space-y-2">
                <label className="text-xs font-bold">Size:</label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded text-sm"
                >
                  {product.sizes?.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold">Color:</label>
                <select
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded text-sm"
                >
                  {product.colors?.map(color => (
                    <option key={color} value={color}>{color}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleQuickAdd}
                className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-2 rounded font-bold text-sm hover:opacity-90"
              >
                Add to Cart
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowQuickAdd(true)}
              className="bg-white dark:bg-dark-secondary text-gray-900 dark:text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Quick Add
            </button>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="pt-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-bold text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-300">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-2">
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            ${product.price.toFixed(2)}
          </p>
          <div className="flex items-center space-x-1">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < Math.floor(product.rating) ? '★' : '☆'}>
                  ★
                </span>
              ))}
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-400">({product.reviews})</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
