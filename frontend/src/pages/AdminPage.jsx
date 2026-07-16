import React, { useState, useEffect } from 'react'
import axios from 'axios'

const AdminPage = ({ showToast }) => {
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [formData, setFormData] = useState({ name: '', category: 'tops', price: '', description: '' })

  useEffect(() => { if (activeTab === 'analytics') fetchAnalytics() }, [activeTab])

  const fetchAnalytics = async () => {
    try {
      const resp = await axios.get('http://localhost:5000/ai/admin-analytics')
      setAnalytics(resp.data)
    } catch (err) { console.error(err) }
  }

  const handleInputChange = (e) => { const { name, value } = e.target; setFormData(prev => ({ ...prev, [name]: value })) }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post('http://localhost:5000/admin/products', formData)
      if (response.data.success) {
        showToast('Product added successfully!', 'success')
        setFormData({ name: '', category: 'tops', price: '', description: '' })
        setProducts([...products, response.data.product])
      }
    } catch (error) { showToast('Failed to add product', 'error') }
  }

  const handleDeleteProduct = async (productId) => {
    try {
      const response = await axios.delete(`http://localhost:5000/admin/products/${productId}`)
      if (response.data.success) {
        showToast('Product deleted successfully!', 'success')
        setProducts(products.filter(p => p.id !== productId))
      }
    } catch (error) { showToast('Failed to delete product', 'error') }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Admin Panel</h1>
        <div className="flex space-x-4 border-b border-gray-300 dark:border-gray-600 overflow-x-auto">
          {['products', 'orders', 'analytics'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-bold border-b-2 transition capitalize whitespace-nowrap ${activeTab === tab ? 'text-gray-900 dark:text-white border-gray-900 dark:border-white' : 'text-gray-600 dark:text-gray-400 border-transparent'}`}>
              {tab === 'analytics' ? '📊 AI Analytics' : tab === 'products' ? 'Manage Products' : 'View Orders'}
            </button>
          ))}
        </div>
      </div>

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="glass rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Add New Product</h2>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Product Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm" placeholder="Enter product name" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Category</label>
                <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm">
                  <option value="tops">Tops</option><option value="bottoms">Bottoms</option><option value="outerwear">Outerwear</option>
                  <option value="dresses">Dresses</option><option value="shoes">Shoes</option><option value="accessories">Accessories</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Price</label>
                <input type="number" name="price" value={formData.price} onChange={handleInputChange} required className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm" placeholder="Enter price" step="0.01" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Description</label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm" placeholder="Enter description" rows="3"></textarea>
              </div>
              <button type="submit" className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-2 rounded-lg font-bold hover:opacity-90">Add Product</button>
            </form>
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Products List</h2>
            <div className="space-y-4">
              {products.length > 0 ? products.map(product => (
                <div key={product.id} className="bg-white dark:bg-dark-secondary rounded-lg shadow-subtle p-4 flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">{product.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">${product.price}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 capitalize">{product.category}</p>
                  </div>
                  <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 hover:text-red-700 font-bold">Delete</button>
                </div>
              )) : <p className="text-gray-600 dark:text-gray-400">No products added yet.</p>}
            </div>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="bg-white dark:bg-dark-secondary rounded-lg shadow-subtle p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Orders</h2>
          <p className="text-gray-600 dark:text-gray-400">Orders will appear here as they are placed. This is a demo view showing order management capability.</p>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && analytics && (
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl p-6 text-white">
              <p className="text-white/70 text-sm">Total Products</p>
              <p className="text-3xl font-bold">{analytics.totalProducts}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl p-6 text-white">
              <p className="text-white/70 text-sm">Avg Rating</p>
              <p className="text-3xl font-bold">{analytics.avgRating} ⭐</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl p-6 text-white">
              <p className="text-white/70 text-sm">Image Searches</p>
              <p className="text-3xl font-bold">{analytics.topImageSearches}</p>
            </div>
            <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl p-6 text-white">
              <p className="text-white/70 text-sm">Categories</p>
              <p className="text-3xl font-bold">{Object.keys(analytics.categories).length}</p>
            </div>
          </div>

          {/* Top Selling */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-dark-secondary rounded-xl shadow-subtle p-6">
              <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">🏆 Top Selling Products</h3>
              <div className="space-y-3">
                {analytics.topSelling?.map((p, i) => (
                  <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-xs font-bold">#{i + 1}</span>
                      <span className="text-sm font-medium">{p.name}</span>
                    </div>
                    <span className="text-sm text-gray-500">{p.sales} sales</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-dark-secondary rounded-xl shadow-subtle p-6">
              <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">🔍 Most Searched Terms</h3>
              <div className="space-y-3">
                {analytics.topSearched?.map((term, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                    <span className="text-sm font-medium">{term}</span>
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs">{Math.floor(Math.random() * 100) + 20} searches</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Category Distribution */}
          <div className="bg-white dark:bg-dark-secondary rounded-xl shadow-subtle p-6">
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">📊 Category Distribution</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {Object.entries(analytics.categories).map(([cat, count]) => (
                <div key={cat} className="text-center p-4 bg-gray-50 dark:bg-dark-bg rounded-xl">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{count}</p>
                  <p className="text-xs text-gray-500 capitalize mt-1">{cat}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPage
