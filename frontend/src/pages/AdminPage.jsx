import React, { useState } from 'react'
import axios from 'axios'

const AdminPage = ({ showToast }) => {
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    category: 'tops',
    price: '',
    description: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post('http://localhost:5000/admin/products', formData)
      if (response.data.success) {
        showToast('Product added successfully!', 'success')
        setFormData({ name: '', category: 'tops', price: '', description: '' })
        setProducts([...products, response.data.product])
      }
    } catch (error) {
      showToast('Failed to add product', 'error')
    }
  }

  const handleDeleteProduct = async (productId) => {
    try {
      const response = await axios.delete(`http://localhost:5000/admin/products/${productId}`)
      if (response.data.success) {
        showToast('Product deleted successfully!', 'success')
        setProducts(products.filter(p => p.id !== productId))
      }
    } catch (error) {
      showToast('Failed to delete product', 'error')
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Admin Panel</h1>

        {/* Tabs */}
        <div className="flex space-x-4 border-b border-gray-300 dark:border-gray-600">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 font-bold border-b-2 transition ${
              activeTab === 'products'
                ? 'text-gray-900 dark:text-white border-gray-900 dark:border-white'
                : 'text-gray-600 dark:text-gray-400 border-transparent'
            }`}
          >
            Manage Products
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 font-bold border-b-2 transition ${
              activeTab === 'orders'
                ? 'text-gray-900 dark:text-white border-gray-900 dark:border-white'
                : 'text-gray-600 dark:text-gray-400 border-transparent'
            }`}
          >
            View Orders
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="glass rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Add New Product</h2>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                  placeholder="Enter product name"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                >
                  <option value="tops">Tops</option>
                  <option value="bottoms">Bottoms</option>
                  <option value="outerwear">Outerwear</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Price</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                  placeholder="Enter price"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                  placeholder="Enter description"
                  rows="3"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-2 rounded-lg font-bold hover:opacity-90"
              >
                Add Product
              </button>
            </form>
          </div>

          {/* Products List */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Products List</h2>
            <div className="space-y-4">
              {products.length > 0 ? (
                products.map(product => (
                  <div key={product.id} className="bg-white dark:bg-dark-secondary rounded-lg shadow-subtle p-4 flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">{product.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">${product.price}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 capitalize">{product.category}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="text-red-600 hover:text-red-700 font-bold"
                    >
                      Delete
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-gray-600 dark:text-gray-400">No products added yet.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="bg-white dark:bg-dark-secondary rounded-lg shadow-subtle p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Orders</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Orders will appear here as they are placed. This is a demo view showing order management capability.
          </p>
        </div>
      )}
    </div>
  )
}

export default AdminPage
