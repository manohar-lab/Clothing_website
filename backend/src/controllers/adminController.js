import { v4 as uuidv4 } from 'uuid'

// Using mock data that persists during runtime
let productList = []
let allOrders = []

export const addProduct = (req, res) => {
  const { name, category, price, description, sizes, colors } = req.body

  if (!name || !category || !price) {
    return res.status(400).json({ success: false, message: 'Missing required fields' })
  }

  const newProduct = {
    id: uuidv4(),
    name,
    category,
    price,
    description,
    sizes: sizes || [],
    colors: colors || [],
    images: [],
    rating: 0,
    reviews: 0,
    inStock: true,
    bestseller: false
  }

  productList.push(newProduct)

  res.status(201).json({
    success: true,
    message: 'Product added successfully',
    product: newProduct
  })
}

export const updateProduct = (req, res) => {
  const { id } = req.params
  const { name, price, description, inStock } = req.body

  const productIndex = productList.findIndex(p => p.id === id)

  if (productIndex === -1) {
    return res.status(404).json({ success: false, message: 'Product not found' })
  }

  if (name) productList[productIndex].name = name
  if (price) productList[productIndex].price = price
  if (description) productList[productIndex].description = description
  if (inStock !== undefined) productList[productIndex].inStock = inStock

  res.json({
    success: true,
    message: 'Product updated successfully',
    product: productList[productIndex]
  })
}

export const deleteProduct = (req, res) => {
  const { id } = req.params
  const productIndex = productList.findIndex(p => p.id === id)

  if (productIndex === -1) {
    return res.status(404).json({ success: false, message: 'Product not found' })
  }

  const deletedProduct = productList.splice(productIndex, 1)

  res.json({
    success: true,
    message: 'Product deleted successfully',
    product: deletedProduct[0]
  })
}

export const getAllOrders = (req, res) => {
  res.json({
    success: true,
    data: allOrders,
    count: allOrders.length
  })
}
