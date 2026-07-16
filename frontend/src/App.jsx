import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderSuccessPage from './pages/OrderSuccessPage'
import AdminPage from './pages/AdminPage'
import AISearchResultsPage from './pages/AISearchResultsPage'
import WishlistPage from './pages/WishlistPage'
import TrendingPage from './pages/TrendingPage'
import { CartProvider } from './context/CartContext'
import { useTheme } from './hooks/useTheme'

function App() {
  const { theme } = useTheme()
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  return (
    <BrowserRouter>
      <CartProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage showToast={showToast} />} />
              <Route path="/products" element={<ProductsPage showToast={showToast} />} />
              <Route path="/product/:id" element={<ProductDetailPage showToast={showToast} />} />
              <Route path="/cart" element={<CartPage showToast={showToast} />} />
              <Route path="/checkout" element={<CheckoutPage showToast={showToast} />} />
              <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
              <Route path="/admin" element={<AdminPage showToast={showToast} />} />
              <Route path="/ai-search-results" element={<AISearchResultsPage showToast={showToast} />} />
              <Route path="/wishlist" element={<WishlistPage showToast={showToast} />} />
              <Route path="/trending" element={<TrendingPage showToast={showToast} />} />
            </Routes>
          </main>
          <Footer />
          {toast && <Toast message={toast.message} type={toast.type} />}
        </div>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
