import React, { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import axios from 'axios'

const HomePage = ({ showToast }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/products?limit=4')
      setProducts(response.data.data.slice(0, 4))
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleQuickAdd = (productName) => {
    showToast(`${productName} added to cart!`, 'success')
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-96 md:h-screen bg-gradient-to-r from-gray-900 to-gray-700 dark:from-black dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1556821552-5f63602af67f?w=1200&h=800&fit=crop"
            alt="Hero"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold drop-shadow-lg animate-fadeIn">
              Elevate Your Style
            </h1>
            <p className="text-lg md:text-2xl text-gray-200 drop-shadow-lg max-w-2xl mx-auto">
              Premium clothing for the modern lifestyle
            </p>
            <a
              href="/products"
              className="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Shop Now
            </a>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Featured Collections
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="group cursor-pointer relative overflow-hidden rounded-lg shadow-subtle h-64">
            <img
              src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=500&fit=crop"
              alt="Men's Collection"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
              <div className="text-center text-white">
                <h3 className="text-3xl font-bold drop-shadow-lg">Men's</h3>
              </div>
            </div>
          </div>

          <div className="group cursor-pointer relative overflow-hidden rounded-lg shadow-subtle h-64">
            <img
              src="https://images.unsplash.com/photo-1595777712802-c8c12f1d0369?w=600&h=500&fit=crop"
              alt="Women's Collection"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
              <div className="text-center text-white">
                <h3 className="text-3xl font-bold drop-shadow-lg">Women's</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Best Sellers */}
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Best Sellers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading
            ? [...Array(4)].map((_, i) => <ProductSkeleton key={i} />)
            : products.map(product => (
              <ProductCard key={product.id} product={product} onQuickAdd={handleQuickAdd} />
            ))
          }
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-100 dark:bg-dark-secondary py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <svg className="w-12 h-12 text-gray-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Free Shipping</h3>
              <p className="text-gray-600 dark:text-gray-400">On orders over $100</p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <svg className="w-12 h-12 text-gray-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Quality Assured</h3>
              <p className="text-gray-600 dark:text-gray-400">Premium materials and craftsmanship</p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <svg className="w-12 h-12 text-gray-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Easy Returns</h3>
              <p className="text-gray-600 dark:text-gray-400">30-day return policy</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
