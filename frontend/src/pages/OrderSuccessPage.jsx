import React, { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const OrderSuccessPage = () => {
  const { orderId } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      // Auto redirect after 10 seconds
    }, 10000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-md mx-auto text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center animate-bounce-sm">
            <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Order Confirmed!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Thank you for your purchase. Your order has been successfully placed.
          </p>
        </div>

        <div className="bg-gray-100 dark:bg-dark-secondary rounded-lg p-4 space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-400">Order ID</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white break-all">{orderId}</p>
        </div>

        <div className="space-y-2">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            We've sent a confirmation email to your email address.
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            You can track your order in your account.
          </p>
        </div>

        <div className="space-y-3 pt-4">
          <button
            onClick={() => navigate('/')}
            className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-3 rounded-lg font-bold hover:opacity-90"
          >
            Return to Home
          </button>
          <button
            onClick={() => navigate('/products')}
            className="w-full border-2 border-gray-300 dark:border-gray-600 py-3 rounded-lg font-bold hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Continue Shopping
          </button>
        </div>

        <div className="border-t border-gray-300 dark:border-gray-600 pt-6 space-y-4">
          <h3 className="font-bold text-gray-900 dark:text-white">What's Next?</h3>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li>✓ Your order will be processed and shipped within 1-2 business days</li>
            <li>✓ Tracking information will be sent to your email</li>
            <li>✓ Free returns within 30 days</li>
            <li>✓ Customer support available 24/7</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccessPage
