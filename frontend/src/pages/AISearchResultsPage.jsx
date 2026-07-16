import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

const AISearchResultsPage = ({ showToast }) => {
  const location = useLocation()
  const { results = [], query, parsed, type } = location.state || {}

  const handleQuickAdd = (name) => showToast(`${name} added to cart!`, 'success')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white px-2 py-0.5 rounded-full font-bold">AI</span>
          <span className="text-sm text-gray-500 dark:text-gray-400">{type === 'visual' ? 'Visual Search' : 'Smart Search'} Results</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {type === 'visual' ? 'Visually Similar Products' : `Results for "${typeof query === 'string' ? query : 'your search'}"`}
        </h1>
        {parsed && (
          <div className="flex flex-wrap gap-2 mt-3">
            {parsed.colors?.map(c => <span key={c} className="px-3 py-1 bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 rounded-full text-xs font-medium capitalize">{c}</span>)}
            {parsed.categories?.map(c => <span key={c} className="px-3 py-1 bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-700 dark:text-fuchsia-300 rounded-full text-xs font-medium capitalize">{c}</span>)}
            {parsed.gender && <span className="px-3 py-1 bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium capitalize">{parsed.gender}</span>}
            {parsed.occasion && <span className="px-3 py-1 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 rounded-full text-xs font-medium capitalize">{parsed.occasion}</span>}
            {parsed.maxPrice && <span className="px-3 py-1 bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 rounded-full text-xs font-medium">Under ${parsed.maxPrice}</span>}
          </div>
        )}
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{results.length} products found</p>
      </div>

      {/* Results */}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map(product => (
            <div key={product.id} className="relative">
              <ProductCard product={product} onQuickAdd={handleQuickAdd} />
              {/* Similarity badge */}
              <div className="absolute top-2 right-2 z-20">
                <div className={`px-2 py-1 rounded-full text-xs font-bold ${
                  product.similarityScore >= 70 ? 'bg-green-500 text-white' :
                  product.similarityScore >= 40 ? 'bg-yellow-500 text-white' : 'bg-gray-500 text-white'
                }`}>
                  {Math.round(product.similarityScore)}% match
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No results found</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Try different search terms or upload another image</p>
          <Link to="/products" className="inline-block bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 rounded-lg font-bold hover:opacity-90">Browse All Products</Link>
        </div>
      )}
    </div>
  )
}

export default AISearchResultsPage
