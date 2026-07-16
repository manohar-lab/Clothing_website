import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import ProductSkeleton from '../components/ProductSkeleton'
import ProductCard from '../components/ProductCard'
import axios from 'axios'

const ProductDetailPage = ({ showToast }) => {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [recommendations, setRecommendations] = useState(null)
  const [zoomed, setZoomed] = useState(false)
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 })
  const [wishlisted, setWishlisted] = useState(false)

  useEffect(() => {
    fetchProduct()
    fetchRecommendations()
    checkWishlist()
  }, [id])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`http://localhost:5000/products/${id}`)
      const prod = response.data.data
      setProduct(prod)
      setSelectedSize(prod.sizes?.[0] || '')
      setSelectedColor(prod.colors?.[0] || '')
    } catch (error) {
      console.error('Error fetching product:', error)
      showToast('Product not found', 'error')
    } finally {
      setLoading(false)
    }
  }

  const fetchRecommendations = async () => {
    try {
      const resp = await axios.get(`http://localhost:5000/ai/recommendations/${id}`)
      setRecommendations(resp.data)
    } catch (err) { console.error(err) }
  }

  const checkWishlist = () => {
    const wl = JSON.parse(localStorage.getItem('wishlist') || '[]')
    setWishlisted(wl.some(w => w.id === id))
  }

  const toggleWishlist = () => {
    let wl = JSON.parse(localStorage.getItem('wishlist') || '[]')
    if (wishlisted) {
      wl = wl.filter(w => w.id !== id)
      showToast('Removed from wishlist', 'success')
    } else {
      wl.push(product)
      showToast('Added to wishlist! ❤️', 'success')
    }
    localStorage.setItem('wishlist', JSON.stringify(wl))
    setWishlisted(!wishlisted)
  }

  const handleAddToCart = () => {
    if (!selectedSize) { showToast('Please select a size', 'error'); return }
    addToCart(product, quantity, selectedSize, selectedColor)
    showToast(`${product.name} added to cart!`, 'success')
    setQuantity(1)
    // Track recently viewed
    const rv = JSON.parse(localStorage.getItem('recentlyViewed') || '[]')
    const updated = [product, ...rv.filter(p => p.id !== product.id)].slice(0, 10)
    localStorage.setItem('recentlyViewed', JSON.stringify(updated))
  }

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setZoomPos({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 })
  }

  // Review summary
  const getReviewSummary = () => {
    if (!product?.reviewList?.length) return null
    const reviews = product.reviewList
    const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    const pros = reviews.filter(r => r.rating >= 4).map(r => r.title).slice(0, 3)
    const cons = reviews.filter(r => r.rating < 4).map(r => r.title).slice(0, 2)
    return { avgRating, pros, cons, total: reviews.length }
  }

  if (loading) {
    return (<div className="max-w-7xl mx-auto px-4 py-12"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><ProductSkeleton /><ProductSkeleton /></div></div>)
  }
  if (!product) {
    return (<div className="max-w-7xl mx-auto px-4 py-12 text-center"><p className="text-gray-600">Product not found</p></div>)
  }

  const reviewSummary = getReviewSummary()
  const deliveryDate = new Date(Date.now() + 5 * 86400000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Images with zoom */}
        <div className="space-y-4">
          <div className="w-full h-96 md:h-[600px] bg-gray-100 dark:bg-dark-secondary rounded-lg overflow-hidden relative cursor-zoom-in"
            onMouseEnter={() => setZoomed(true)} onMouseLeave={() => setZoomed(false)} onMouseMove={handleMouseMove}>
            <img src={product.images?.[selectedImage]} alt={product.name}
              className="w-full h-full object-cover" style={zoomed ? { transform: 'scale(2)', transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : {}} />
            {product.discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">{product.discount}% OFF</span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images?.map((img, idx) => (
              <button key={idx} onClick={() => setSelectedImage(idx)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${selectedImage === idx ? 'border-gray-900 dark:border-white' : 'border-gray-200 dark:border-gray-700'}`}>
                <img src={img} alt={`View ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            {product.bestseller && <span className="inline-block bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-3 py-1 rounded-full text-xs font-bold mb-3">BESTSELLER</span>}
            {product.brand && <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{product.brand}</p>}
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">{product.name}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex text-yellow-400 text-lg">
                {[...Array(5)].map((_, i) => (<span key={i}>{'★'}</span>))}
              </div>
              <span className="text-gray-600 dark:text-gray-400">({product.reviews} reviews)</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
            {product.originalPrice > product.price && (
              <span className="text-xl text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{product.description}</p>

          {/* Product attributes */}
          <div className="flex flex-wrap gap-2">
            {product.material && <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium">{product.material}</span>}
            {product.fit && <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium">{product.fit} Fit</span>}
            {product.occasion && <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium">{product.occasion}</span>}
            {product.season && <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium">{product.season}</span>}
          </div>

          {/* Size Selection */}
          <div>
            <label className="block text-sm font-bold mb-3 text-gray-900 dark:text-white">Size</label>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes?.map(size => (
                <button key={size} onClick={() => setSelectedSize(size)}
                  className={`py-2 rounded-lg font-bold text-sm transition ${selectedSize === size ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900' : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div>
            <label className="block text-sm font-bold mb-3 text-gray-900 dark:text-white">Color</label>
            <div className="flex flex-wrap gap-3">
              {product.colors?.map(color => (
                <button key={color} onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 rounded-lg font-bold text-sm transition border-2 ${selectedColor === color ? 'border-gray-900 dark:border-white' : 'border-gray-300 dark:border-gray-600'}`}>
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-bold mb-3 text-gray-900 dark:text-white">Quantity</label>
            <div className="flex items-center space-x-4">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg font-bold">−</button>
              <span className="text-xl font-bold w-8 text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg font-bold">+</button>
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <button onClick={handleAddToCart} disabled={!product.inStock}
              className={`w-full py-3 rounded-lg font-bold text-lg transition ${product.inStock ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:opacity-90' : 'bg-gray-400 text-gray-600 cursor-not-allowed'}`}>
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <button onClick={toggleWishlist}
              className={`w-full py-3 border-2 rounded-lg font-bold transition flex items-center justify-center gap-2 ${wishlisted ? 'border-red-500 text-red-500 bg-red-50 dark:bg-red-500/10' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
              {wishlisted ? '❤️ In Wishlist' : '🤍 Add to Wishlist'}
            </button>
          </div>

          {/* Info */}
          <div className="border-t border-gray-300 dark:border-gray-600 pt-6 space-y-3">
            <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Est. Delivery:</span><span className="font-medium text-green-600">{deliveryDate}</span></div>
            <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Category:</span><span className="font-medium capitalize">{product.category}</span></div>
            <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Availability:</span><span className={product.inStock ? 'text-green-600' : 'text-red-600'}>{product.inStock ? 'In Stock' : 'Out of Stock'}</span></div>
            <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Return Policy:</span><span className="font-medium">30-day free returns</span></div>
          </div>
        </div>
      </div>

      {/* AI Review Summary */}
      {reviewSummary && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
            <span className="text-xs bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white px-2 py-0.5 rounded-full font-bold">AI</span>
            Review Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 dark:bg-green-500/10 rounded-xl p-4">
              <h3 className="font-bold text-green-700 dark:text-green-400 mb-2">👍 Pros</h3>
              <ul className="space-y-1 text-sm text-green-800 dark:text-green-300">{reviewSummary.pros.map((p, i) => <li key={i}>✓ {p}</li>)}</ul>
            </div>
            <div className="bg-red-50 dark:bg-red-500/10 rounded-xl p-4">
              <h3 className="font-bold text-red-700 dark:text-red-400 mb-2">👎 Cons</h3>
              {reviewSummary.cons.length ? <ul className="space-y-1 text-sm text-red-800 dark:text-red-300">{reviewSummary.cons.map((c, i) => <li key={i}>✗ {c}</li>)}</ul> : <p className="text-sm text-gray-500">No cons reported</p>}
            </div>
            <div className="bg-blue-50 dark:bg-blue-500/10 rounded-xl p-4">
              <h3 className="font-bold text-blue-700 dark:text-blue-400 mb-2">📊 Overall</h3>
              <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{reviewSummary.avgRating}/5</p>
              <p className="text-sm text-blue-600 dark:text-blue-400">Based on {reviewSummary.total} reviews</p>
            </div>
          </div>
          {/* Individual reviews */}
          <div className="mt-6 space-y-4">
            {product.reviewList?.map((r, i) => (
              <div key={i} className="bg-white dark:bg-dark-secondary rounded-lg p-4 shadow-subtle">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{r.user}</span>
                    <span className="text-yellow-400 text-sm">{'★'.repeat(r.rating)}</span>
                  </div>
                  <span className="text-xs text-gray-400">{r.date}</span>
                </div>
                <p className="font-medium text-sm mb-1">{r.title}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Complete the Look */}
      {recommendations?.completeTheLook?.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Complete the Look</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {recommendations.completeTheLook.map(p => <ProductCard key={p.id} product={p} onQuickAdd={(n) => showToast(`${n} added to cart!`)} />)}
          </div>
        </div>
      )}

      {/* Similar Products */}
      {recommendations?.similar?.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Similar Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {recommendations.similar.slice(0, 4).map(p => <ProductCard key={p.id} product={p} onQuickAdd={(n) => showToast(`${n} added to cart!`)} />)}
          </div>
        </div>
      )}

      {/* Customers Also Viewed */}
      {recommendations?.alsoViewed?.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Customers Also Viewed</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {recommendations.alsoViewed.map(p => <ProductCard key={p.id} product={p} onQuickAdd={(n) => showToast(`${n} added to cart!`)} />)}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetailPage
