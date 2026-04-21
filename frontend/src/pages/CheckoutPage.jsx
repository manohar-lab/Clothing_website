import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import axios from 'axios'

const CheckoutPage = ({ showToast }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { cart, clearCart } = useCart()
  const [processing, setProcessing] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    zip: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  })

  const total = location.state?.total || 0

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handlePayment = async (e) => {
    e.preventDefault()

    if (!formData.firstName || !formData.email || !formData.address || !formData.cardNumber) {
      showToast('Please fill in all required fields', 'error')
      return
    }

    setProcessing(true)

    try {
      // Create order
      const orderResponse = await axios.post('http://localhost:5000/orders/create', {
        userId: 'demo-user',
        items: cart,
        totalPrice: total,
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.zip}, ${formData.country}`
      })

      // Process payment
      await axios.post('http://localhost:5000/orders/payment', {
        orderId: orderResponse.data.order.id,
        cardNumber: formData.cardNumber,
        expiryDate: formData.expiryDate,
        cvv: formData.cvv
      })

      showToast('Payment successful!', 'success')
      clearCart()
      navigate(`/order-success/${orderResponse.data.order.id}`)
    } catch (error) {
      showToast(error.response?.data?.message || 'Payment failed. Please try again.', 'error')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handlePayment} className="space-y-8">
            {/* Shipping Information */}
            <div className="bg-white dark:bg-dark-secondary rounded-lg shadow-subtle p-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  required
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  required
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="col-span-2 px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="col-span-2 px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  className="col-span-2 px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                />
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                />
                <input
                  type="text"
                  name="zip"
                  placeholder="ZIP Code"
                  value={formData.zip}
                  onChange={handleInputChange}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                />
                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="col-span-2 px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                />
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white dark:bg-dark-secondary rounded-lg shadow-subtle p-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Payment Information</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Card Number"
                  required
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  maxLength="16"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="expiryDate"
                    placeholder="MM/YY"
                    required
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    maxLength="5"
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                  />
                  <input
                    type="text"
                    name="cvv"
                    placeholder="CVV"
                    required
                    value={formData.cvv}
                    onChange={handleInputChange}
                    maxLength="4"
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-4">
                Test Card: 4111111111111111, Any future date, Any 3-digit CVV
              </p>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-3 rounded-lg font-bold hover:opacity-90 disabled:opacity-50"
            >
              {processing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="glass rounded-lg p-6 h-fit">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Order Summary</h2>
          <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between pb-4 border-b border-gray-300 dark:border-gray-600">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Qty: {item.quantity} × ${item.selectedPrice.toFixed(2)}
                  </p>
                </div>
                <p className="font-bold text-gray-900 dark:text-white">
                  ${(item.selectedPrice * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-300 dark:border-gray-600 pt-4">
            <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
