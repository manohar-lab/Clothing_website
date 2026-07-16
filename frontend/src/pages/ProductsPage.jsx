import React, { useState, useEffect, useRef, useCallback } from 'react'
import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import axios from 'axios'

const FILTER_OPTIONS = {
  categories: ['all', 'tops', 'bottoms', 'outerwear', 'dresses', 'shoes', 'accessories'],
  genders: ['all', 'men', 'women', 'unisex'],
  materials: ['all', 'Cotton', 'Denim', 'Leather', 'Wool Blend', 'Silk', 'Linen', 'Cashmere', 'Chiffon', 'Canvas'],
  occasions: ['all', 'Casual', 'Formal', 'Party', 'Sport'],
  patterns: ['all', 'Solid', 'Striped', 'Floral', 'Graphic'],
  fits: ['all', 'Slim', 'Regular', 'Oversized', 'Relaxed', 'Tailored'],
  seasons: ['all', 'All Season', 'Summer', 'Winter', 'Autumn', 'Spring'],
}

const ProductsPage = ({ showToast }) => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('all')
  const [gender, setGender] = useState('all')
  const [material, setMaterial] = useState('all')
  const [occasion, setOccasion] = useState('all')
  const [pattern, setPattern] = useState('all')
  const [fit, setFit] = useState('all')
  const [season, setSeason] = useState('all')
  const [priceRange, setPriceRange] = useState([0, 300])
  const [sortBy, setSortBy] = useState('newest')
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [displayCount, setDisplayCount] = useState(12)
  const loaderRef = useRef(null)

  useEffect(() => { fetchProducts() }, [])

  useEffect(() => { filterAndSortProducts() }, [products, category, gender, material, occasion, pattern, fit, season, priceRange, sortBy, searchTerm])

  // Infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && displayCount < filteredProducts.length) {
        setDisplayCount(prev => prev + 8)
      }
    }, { threshold: 0.1 })
    if (loaderRef.current) observer.observe(loaderRef.current)
    return () => observer.disconnect()
  }, [displayCount, filteredProducts.length])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:5000/products')
      setProducts(response.data.data)
    } catch (error) {
      console.error('Error fetching products:', error)
      showToast('Failed to load products', 'error')
    } finally { setLoading(false) }
  }

  const filterAndSortProducts = () => {
    let filtered = [...products]
    if (searchTerm) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.description?.toLowerCase().includes(searchTerm.toLowerCase()) || p.tags?.some(t => t.includes(searchTerm.toLowerCase())))
    if (category !== 'all') filtered = filtered.filter(p => p.category === category)
    if (gender !== 'all') filtered = filtered.filter(p => p.gender === gender)
    if (material !== 'all') filtered = filtered.filter(p => p.material === material)
    if (occasion !== 'all') filtered = filtered.filter(p => p.occasion === occasion)
    if (pattern !== 'all') filtered = filtered.filter(p => p.pattern === pattern)
    if (fit !== 'all') filtered = filtered.filter(p => p.fit === fit)
    if (season !== 'all') filtered = filtered.filter(p => p.season === season)
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    switch (sortBy) {
      case 'price-low': filtered.sort((a, b) => a.price - b.price); break
      case 'price-high': filtered.sort((a, b) => b.price - a.price); break
      case 'rating': filtered.sort((a, b) => b.rating - a.rating); break
      case 'popular': filtered.sort((a, b) => (b.purchaseCount || 0) - (a.purchaseCount || 0)); break
      default: break
    }
    setFilteredProducts(filtered)
    setDisplayCount(12)
  }

  const activeFilters = [category, gender, material, occasion, pattern, fit, season].filter(f => f !== 'all').length
  const clearFilters = () => { setCategory('all'); setGender('all'); setMaterial('all'); setOccasion('all'); setPattern('all'); setFit('all'); setSeason('all'); setPriceRange([0, 300]) }
  const handleQuickAdd = (productName) => showToast(`${productName} added to cart!`, 'success')

  const FilterSelect = ({ label, value, onChange, options }) => (
    <div>
      <label className="block text-xs font-bold mb-1.5 text-gray-900 dark:text-white">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm">
        {options.map(o => <option key={o} value={o} className="capitalize">{o === 'all' ? `All ${label}` : o}</option>)}
      </select>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Shop</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">{filteredProducts.length} products</span>
          <button onClick={() => setShowFilters(!showFilters)} className="md:hidden px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-bold flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            Filters {activeFilters > 0 && <span className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-1.5 py-0.5 rounded-full text-xs">{activeFilters}</span>}
          </button>
        </div>
      </div>

      {/* Active filter chips */}
      {activeFilters > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {category !== 'all' && <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium flex items-center gap-1 capitalize">{category}<button onClick={() => setCategory('all')} className="ml-1">×</button></span>}
          {gender !== 'all' && <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium flex items-center gap-1 capitalize">{gender}<button onClick={() => setGender('all')} className="ml-1">×</button></span>}
          {material !== 'all' && <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium flex items-center gap-1">{material}<button onClick={() => setMaterial('all')} className="ml-1">×</button></span>}
          {occasion !== 'all' && <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium flex items-center gap-1">{occasion}<button onClick={() => setOccasion('all')} className="ml-1">×</button></span>}
          {pattern !== 'all' && <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium flex items-center gap-1">{pattern}<button onClick={() => setPattern('all')} className="ml-1">×</button></span>}
          {fit !== 'all' && <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium flex items-center gap-1">{fit}<button onClick={() => setFit('all')} className="ml-1">×</button></span>}
          {season !== 'all' && <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium flex items-center gap-1">{season}<button onClick={() => setSeason('all')} className="ml-1">×</button></span>}
          <button onClick={clearFilters} className="px-3 py-1 text-red-500 text-xs font-bold">Clear All</button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className={`md:col-span-1 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="glass p-6 rounded-lg space-y-5 sticky top-20">
            {/* Search */}
            <div>
              <label className="block text-xs font-bold mb-1.5 text-gray-900 dark:text-white">Search</label>
              <input type="text" placeholder="Search products..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm" />
            </div>

            <FilterSelect label="Category" value={category} onChange={setCategory} options={FILTER_OPTIONS.categories} />
            <FilterSelect label="Gender" value={gender} onChange={setGender} options={FILTER_OPTIONS.genders} />
            <FilterSelect label="Material" value={material} onChange={setMaterial} options={FILTER_OPTIONS.materials} />
            <FilterSelect label="Occasion" value={occasion} onChange={setOccasion} options={FILTER_OPTIONS.occasions} />
            <FilterSelect label="Pattern" value={pattern} onChange={setPattern} options={FILTER_OPTIONS.patterns} />
            <FilterSelect label="Fit" value={fit} onChange={setFit} options={FILTER_OPTIONS.fits} />
            <FilterSelect label="Season" value={season} onChange={setSeason} options={FILTER_OPTIONS.seasons} />

            {/* Price Filter */}
            <div>
              <label className="block text-xs font-bold mb-1.5 text-gray-900 dark:text-white">Price Range</label>
              <input type="range" min="0" max="300" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])} className="w-full" />
              <div className="text-sm text-gray-600 dark:text-gray-400">${priceRange[0]} - ${priceRange[1]}</div>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-xs font-bold mb-1.5 text-gray-900 dark:text-white">Sort By</label>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm">
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="md:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <ProductSkeleton key={i} />)}
            </div>
          ) : filteredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.slice(0, displayCount).map(product => (
                  <ProductCard key={product.id} product={product} onQuickAdd={handleQuickAdd} />
                ))}
              </div>
              {displayCount < filteredProducts.length && (
                <div ref={loaderRef} className="flex justify-center py-8">
                  <div className="w-8 h-8 border-4 border-gray-300 dark:border-gray-600 border-t-gray-900 dark:border-t-white rounded-full animate-spin" />
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 text-lg">No products found</p>
              <button onClick={clearFilters} className="mt-4 px-6 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-bold text-sm">Clear Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductsPage
