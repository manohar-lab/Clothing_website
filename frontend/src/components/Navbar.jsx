import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useTheme } from '../hooks/useTheme'
import AISearchModal from './AISearchModal'
import SmartSearchBar from './SmartSearchBar'

const Navbar = () => {
  const { cart, user, logout } = useCart()
  const { theme, toggleTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [showAISearch, setShowAISearch] = React.useState(false)
  const [showSmartSearch, setShowSmartSearch] = React.useState(false)

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const wishlistCount = JSON.parse(localStorage.getItem('wishlist') || '[]').length

  return (
    <>
      <nav className="bg-cream dark:bg-dark-secondary shadow-subtle sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center">
                <span className="text-white dark:text-gray-900 font-bold text-sm">LT</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white hidden sm:inline">
                LuxeThread
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium">
                Home
              </Link>
              <Link to="/products" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium">
                Shop
              </Link>
              <Link to="/trending" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium">
                Trending
              </Link>
              <Link to="/admin" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium">
                Admin
              </Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-2">
              {/* Smart Search */}
              <button
                onClick={() => setShowSmartSearch(true)}
                className="p-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded-lg transition"
                title="AI Smart Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* AI Visual Search */}
              <button
                onClick={() => setShowAISearch(true)}
                className="p-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded-lg transition relative"
                title="AI Visual Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded-lg transition"
                title="Toggle dark mode"
              >
                {theme === 'light' ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.536l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.828-2.828a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm.707 5.657a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 1.414l-.707.707zm-7.07-7.07a1 1 0 10-1.414 1.414l.707.707a1 1 0 001.414-1.414l-.707-.707zM3 8a1 1 0 011 1v1a1 1 0 11-2 0V9a1 1 0 011-1zm5.657-.293a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414-1.414l-.707-.707zm0 11.314a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM4.464 4.465a1 1 0 001.414-1.414L4.171 2.05A1 1 0 002.757 3.464l1.707 1.707z" clipRule="evenodd" />
                  </svg>
                )}
              </button>

              {/* User */}
              {user ? (
                <div className="relative group">
                  <button className="px-3 py-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded-lg">
                    <span className="text-sm font-medium">{user.name}</span>
                  </button>
                  <div className="hidden group-hover:block absolute right-0 bg-white dark:bg-dark-secondary shadow-lg rounded-lg py-2">
                    <button
                      onClick={logout}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  to="/products"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hidden sm:block"
                >
                  Login
                </Link>
              )}

              {/* Wishlist */}
              <Link to="/wishlist" className="relative p-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded-lg" title="Wishlist">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {wishlistCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-gray-900 dark:bg-white dark:text-gray-900 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-bg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <Link to="/" className="block px-4 py-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/products" className="block px-4 py-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded" onClick={() => setMobileMenuOpen(false)}>Shop</Link>
              <Link to="/trending" className="block px-4 py-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded" onClick={() => setMobileMenuOpen(false)}>Trending</Link>
              <Link to="/wishlist" className="block px-4 py-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded" onClick={() => setMobileMenuOpen(false)}>Wishlist</Link>
              <Link to="/admin" className="block px-4 py-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded" onClick={() => setMobileMenuOpen(false)}>Admin</Link>
              <button onClick={() => { setShowAISearch(true); setMobileMenuOpen(false) }} className="block w-full text-left px-4 py-2 hover:bg-gray-200 dark:hover:bg-dark-bg rounded text-violet-600 dark:text-violet-400 font-medium">
                📸 AI Visual Search
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Modals */}
      <AISearchModal isOpen={showAISearch} onClose={() => setShowAISearch(false)} />
      <SmartSearchBar isOpen={showSmartSearch} onClose={() => setShowSmartSearch(false)} />
    </>
  )
}

export default Navbar
