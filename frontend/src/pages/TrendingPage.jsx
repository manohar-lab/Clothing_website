import React, { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import axios from 'axios'

const TABS = [
  { key: 'mostViewed', label: 'Most Viewed', icon: '👁️' },
  { key: 'bestSellers', label: 'Best Sellers', icon: '🔥' },
  { key: 'topRated', label: 'Top Rated', icon: '⭐' },
  { key: 'trendingToday', label: 'Trending Today', icon: '📈' },
  { key: 'recentlyAdded', label: 'Recently Added', icon: '🆕' },
  { key: 'mostPurchased', label: 'Most Purchased', icon: '🛍️' },
]

const TrendingPage = ({ showToast }) => {
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('mostViewed')

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const resp = await axios.get('http://localhost:5000/ai/trending')
        setData(resp.data)
      } catch (err) { console.error(err) }
      setLoading(false)
    }
    fetchTrending()
  }, [])

  const handleQuickAdd = (name) => showToast(`${name} added to cart!`, 'success')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Trending</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Discover what's popular right now</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-2">
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition ${
              activeTab === tab.key
                ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Products */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => <ProductSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {(data[activeTab] || []).map((product, idx) => (
            <div key={product.id} className="relative">
              <ProductCard product={product} onQuickAdd={handleQuickAdd} />
              <div className="absolute top-2 left-2 z-20 w-8 h-8 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full flex items-center justify-center font-bold text-sm">
                #{idx + 1}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TrendingPage
