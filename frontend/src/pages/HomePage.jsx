import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import axios from 'axios'

const HomePage = ({ showToast }) => {
  const [products, setProducts] = useState([])
  const [trending, setTrending] = useState([])
  const [recentlyViewed, setRecentlyViewed] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
    fetchTrending()
    setRecentlyViewed(JSON.parse(localStorage.getItem('recentlyViewed') || '[]').slice(0, 4))
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/products?limit=4')
      setProducts(response.data.data.slice(0, 4))
    } catch (error) { console.error('Error fetching products:', error) }
    finally { setLoading(false) }
  }

  const fetchTrending = async () => {
    try {
      const resp = await axios.get('http://localhost:5000/ai/trending')
      setTrending(resp.data.trendingToday || [])
    } catch (err) { console.error(err) }
  }

  const handleQuickAdd = (productName) => showToast(`${productName} added to cart!`, 'success')

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-96 md:h-screen bg-gradient-to-r from-gray-900 to-gray-700 dark:from-black dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1556821552-5f63602af67f?w=1200&h=800&fit=crop" alt="Hero" className="w-full h-full object-cover opacity-40" />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white space-y-6 px-4">
            <h1 className="text-5xl md:text-7xl font-bold drop-shadow-lg animate-fadeIn">Elevate Your Style</h1>
            <p className="text-lg md:text-2xl text-gray-200 drop-shadow-lg max-w-2xl mx-auto">AI-Powered Fashion Platform — Search by Image, Find Your Perfect Look</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="/products" className="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                Shop Now
              </a>
              <Link to="/trending" className="inline-block bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-3 rounded-lg font-bold hover:bg-white/30 transition-all">
                🔥 Trending
              </Link>
            </div>

            {/* AI Search CTA */}
            <div className="max-w-md mx-auto mt-6">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">AI Visual Search</p>
                    <p className="text-white/60 text-xs">Upload any clothing image to find similar products</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">Featured Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="group cursor-pointer relative overflow-hidden rounded-lg shadow-subtle h-64">
            <img src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=500&fit=crop" alt="Men's Collection" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
              <div className="text-center text-white"><h3 className="text-3xl font-bold drop-shadow-lg">Men's</h3></div>
            </div>
          </div>
          <div className="group cursor-pointer relative overflow-hidden rounded-lg shadow-subtle h-64">
            <img src="https://images.unsplash.com/photo-1595777712802-c8c12f1d0369?w=600&h=500&fit=crop" alt="Women's Collection" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
              <div className="text-center text-white"><h3 className="text-3xl font-bold drop-shadow-lg">Women's</h3></div>
            </div>
          </div>
        </div>

        {/* Best Sellers */}
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Best Sellers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading ? [...Array(4)].map((_, i) => <ProductSkeleton key={i} />) : products.map(product => <ProductCard key={product.id} product={product} onQuickAdd={handleQuickAdd} />)}
        </div>
      </section>

      {/* Trending Now */}
      {trending.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">🔥 Trending Now</h2>
            <Link to="/trending" className="text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">View All →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {trending.map(product => <ProductCard key={product.id} product={product} onQuickAdd={handleQuickAdd} />)}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Recently Viewed</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {recentlyViewed.map(product => <ProductCard key={product.id} product={product} onQuickAdd={handleQuickAdd} />)}
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="bg-gray-100 dark:bg-dark-secondary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-violet-100 to-fuchsia-100 dark:from-violet-500/20 dark:to-fuchsia-500/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📸</span>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">AI Visual Search</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Upload an image to find similar products</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center"><span className="text-2xl">📦</span></div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">Free Shipping</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">On orders over $100</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center"><span className="text-2xl">✅</span></div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">Quality Assured</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Premium materials and craftsmanship</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center"><span className="text-2xl">🔄</span></div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">Easy Returns</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">30-day return policy</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
