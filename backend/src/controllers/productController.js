import { products } from '../../data/mockData.js'

let productList = JSON.parse(JSON.stringify(products))

export const getProducts = (req, res) => {
  const { category, minPrice, maxPrice, sort } = req.query

  let filtered = [...productList]

  if (category && category !== 'all') {
    filtered = filtered.filter(p => p.category === category)
  }

  if (minPrice) {
    filtered = filtered.filter(p => p.price >= parseInt(minPrice))
  }

  if (maxPrice) {
    filtered = filtered.filter(p => p.price <= parseInt(maxPrice))
  }

  if (sort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price)
  } else if (sort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price)
  } else if (sort === 'newest') {
    filtered.sort((a, b) => b.id.localeCompare(a.id))
  } else if (sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating)
  }

  res.json({
    success: true,
    data: filtered,
    count: filtered.length
  })
}

export const getProductById = (req, res) => {
  const { id } = req.params
  const product = productList.find(p => p.id === id)

  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' })
  }

  res.json({ success: true, data: product })
}

export const searchProducts = (req, res) => {
  const { q } = req.query

  if (!q) {
    return res.status(400).json({ success: false, message: 'Search query is required' })
  }

  const searchTerm = q.toLowerCase()
  const results = productList.filter(p =>
    p.name.toLowerCase().includes(searchTerm) ||
    p.description.toLowerCase().includes(searchTerm)
  )

  res.json({ success: true, data: results, count: results.length })
}
