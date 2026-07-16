import { products } from '../../data/mockData.js'

// ---- AI Text Similarity Engine ----
function tokenize(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean)
}

function cosineSim(a, b) {
  const allTokens = [...new Set([...Object.keys(a), ...Object.keys(b)])]
  let dot = 0, magA = 0, magB = 0
  for (const t of allTokens) {
    const va = a[t] || 0, vb = b[t] || 0
    dot += va * vb; magA += va * va; magB += vb * vb
  }
  return magA && magB ? dot / (Math.sqrt(magA) * Math.sqrt(magB)) : 0
}

function tfidf(tokens) {
  const freq = {}
  tokens.forEach(t => { freq[t] = (freq[t] || 0) + 1 })
  const len = tokens.length || 1
  Object.keys(freq).forEach(k => { freq[k] /= len })
  return freq
}

function getProductText(p) {
  return [p.name, p.category, p.description, ...(p.colors || []), ...(p.tags || []),
    p.brand || '', p.material || '', p.pattern || '', p.sleeveType || '',
    p.neckType || '', p.fit || '', p.occasion || '', p.season || '', p.gender || ''
  ].join(' ')
}

// ---- NLP Query Parser ----
const COLOR_WORDS = ['black','white','red','blue','green','yellow','pink','purple','orange','brown','grey','gray','beige','cream','navy','charcoal','tan','camel','light blue','dark blue','maroon','olive','teal','burgundy','coral','peach','lavender','mint']
const CATEGORY_MAP = { 'shirt': 'tops', 'tshirt': 'tops', 't-shirt': 'tops', 'top': 'tops', 'blouse': 'tops', 'sweater': 'tops', 'hoodie': 'tops', 'jeans': 'bottoms', 'pants': 'bottoms', 'trousers': 'bottoms', 'shorts': 'bottoms', 'skirt': 'bottoms', 'jacket': 'outerwear', 'coat': 'outerwear', 'blazer': 'outerwear', 'dress': 'dresses', 'shoes': 'shoes', 'sneakers': 'shoes', 'boots': 'shoes', 'heels': 'shoes', 'sandals': 'shoes', 'bag': 'accessories', 'belt': 'accessories', 'watch': 'accessories', 'hat': 'accessories', 'scarf': 'accessories' }
const GENDER_WORDS = ['men','mens',"men's",'women','womens',"women's",'male','female','unisex']
const OCCASION_WORDS = ['formal','casual','party','office','wedding','sport','gym','beach','date','work']
const MATERIAL_WORDS = ['cotton','silk','linen','wool','leather','denim','polyester','velvet','satin','chiffon']

function parseQuery(q) {
  const lower = q.toLowerCase()
  const result = { colors: [], categories: [], gender: null, occasion: null, material: null, minPrice: null, maxPrice: null, keywords: [] }
  
  // Price
  const priceMatch = lower.match(/(?:under|below|less than|max|upto|up to)\s*(?:₹|\$|rs\.?|inr)?\s*(\d+)/i)
  if (priceMatch) result.maxPrice = parseInt(priceMatch[1])
  const priceRange = lower.match(/(\d+)\s*(?:-|to)\s*(\d+)/)
  if (priceRange) { result.minPrice = parseInt(priceRange[1]); result.maxPrice = parseInt(priceRange[2]) }
  
  // Colors
  COLOR_WORDS.forEach(c => { if (lower.includes(c)) result.colors.push(c) })
  
  // Categories
  Object.keys(CATEGORY_MAP).forEach(k => { if (lower.includes(k)) result.categories.push(CATEGORY_MAP[k]) })
  
  // Gender
  GENDER_WORDS.forEach(g => { if (lower.includes(g)) result.gender = g.includes('women') || g.includes('female') ? 'women' : g.includes('unisex') ? 'unisex' : 'men' })
  
  // Occasion & Material
  OCCASION_WORDS.forEach(o => { if (lower.includes(o)) result.occasion = o })
  MATERIAL_WORDS.forEach(m => { if (lower.includes(m)) result.material = m })
  
  result.keywords = tokenize(q)
  return result
}

// ---- API Handlers ----
export const smartSearch = (req, res) => {
  const { q } = req.query
  if (!q) return res.status(400).json({ success: false, message: 'Query required' })
  
  const parsed = parseQuery(q)
  const queryVec = tfidf(tokenize(q))
  
  let results = products.map(p => {
    const productVec = tfidf(tokenize(getProductText(p)))
    let score = cosineSim(queryVec, productVec) * 100
    
    // Boost for exact attribute matches
    if (parsed.colors.length && p.colors?.some(c => parsed.colors.includes(c.toLowerCase()))) score += 25
    if (parsed.categories.length && parsed.categories.includes(p.category)) score += 30
    if (parsed.gender && p.gender?.toLowerCase() === parsed.gender) score += 15
    if (parsed.occasion && p.occasion?.toLowerCase() === parsed.occasion) score += 15
    if (parsed.material && p.material?.toLowerCase().includes(parsed.material)) score += 15
    
    return { ...p, similarityScore: Math.min(score, 99), confidence: Math.min(score + 5, 99) }
  })
  
  // Filter by price
  if (parsed.maxPrice) results = results.filter(p => p.price <= parsed.maxPrice)
  if (parsed.minPrice) results = results.filter(p => p.price >= parsed.minPrice)
  
  results = results.filter(r => r.similarityScore > 5).sort((a, b) => b.similarityScore - a.similarityScore)
  
  res.json({ success: true, data: results, count: results.length, parsed, query: q })
}

export const visualSearch = (req, res) => {
  // Simulates CLIP-like visual search using text attributes from the "image"
  const { attributes } = req.body // { colors, category, pattern, style, description }
  if (!attributes) return res.status(400).json({ success: false, message: 'Attributes required' })
  
  const searchText = [attributes.description || '', attributes.category || '', ...(attributes.colors || []), attributes.pattern || '', attributes.style || ''].join(' ')
  const queryVec = tfidf(tokenize(searchText))
  
  const results = products.map(p => {
    const productVec = tfidf(tokenize(getProductText(p)))
    let score = cosineSim(queryVec, productVec) * 100
    
    if (attributes.colors?.some(c => p.colors?.map(x => x.toLowerCase()).includes(c.toLowerCase()))) score += 30
    if (attributes.category && p.category === attributes.category) score += 25
    if (attributes.pattern && p.pattern?.toLowerCase().includes(attributes.pattern.toLowerCase())) score += 15
    
    return { ...p, similarityScore: Math.round(Math.min(score, 99)), confidence: Math.round(Math.min(score + 3, 99)) }
  }).filter(r => r.similarityScore > 8).sort((a, b) => b.similarityScore - a.similarityScore)
  
  res.json({ success: true, data: results.length ? results : products.slice(0, 6).map(p => ({ ...p, similarityScore: Math.floor(Math.random() * 30) + 10, confidence: Math.floor(Math.random() * 30) + 15 })), count: results.length, message: results.length ? 'Matches found' : 'Showing nearest alternatives' })
}

export const getRecommendations = (req, res) => {
  const { productId } = req.params
  const product = products.find(p => p.id === productId)
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' })
  
  const similar = products.filter(p => p.id !== productId).map(p => {
    let score = 0
    if (p.category === product.category) score += 30
    if (p.colors?.some(c => product.colors?.includes(c))) score += 20
    if (p.gender === product.gender) score += 10
    if (Math.abs(p.price - product.price) < 30) score += 15
    if (p.occasion === product.occasion) score += 10
    if (p.material === product.material) score += 10
    return { ...p, similarityScore: Math.min(score, 99) }
  }).sort((a, b) => b.similarityScore - a.similarityScore)
  
  // Complete the look - find complementary items
  const COMPLEMENT = { tops: ['bottoms','shoes','accessories','outerwear'], bottoms: ['tops','shoes','accessories'], outerwear: ['tops','bottoms','shoes'], dresses: ['shoes','accessories','outerwear'], shoes: ['tops','bottoms','accessories'], accessories: ['tops','bottoms','shoes'] }
  const complementCategories = COMPLEMENT[product.category] || []
  const completeTheLook = complementCategories.map(cat => products.filter(p => p.category === cat && p.id !== productId).sort(() => Math.random() - 0.5)[0]).filter(Boolean)
  
  const alsoViewed = products.filter(p => p.id !== productId).sort(() => Math.random() - 0.5).slice(0, 4)
  
  res.json({ success: true, similar: similar.slice(0, 6), completeTheLook, alsoViewed })
}

export const getTrending = (req, res) => {
  const sorted = [...products]
  const mostViewed = sorted.sort((a, b) => (b.viewCount || b.reviews) - (a.viewCount || a.reviews)).slice(0, 6)
  const bestSellers = sorted.filter(p => p.bestseller).slice(0, 6)
  const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 6)
  const recentlyAdded = [...products].sort((a, b) => (b.addedDate || '').localeCompare(a.addedDate || '')).slice(0, 6)
  const mostPurchased = [...products].sort((a, b) => (b.purchaseCount || b.reviews * 3) - (a.purchaseCount || a.reviews * 3)).slice(0, 6)
  
  res.json({ success: true, mostViewed, bestSellers, topRated, recentlyAdded, mostPurchased, trendingToday: mostViewed.slice(0, 4), trendingThisWeek: topRated.slice(0, 4) })
}

export const getAdminAnalytics = (req, res) => {
  const categoryCount = {}
  const colorCount = {}
  products.forEach(p => {
    categoryCount[p.category] = (categoryCount[p.category] || 0) + 1
    p.colors?.forEach(c => { colorCount[c] = (colorCount[c] || 0) + 1 })
  })
  
  res.json({
    success: true,
    totalProducts: products.length,
    categories: categoryCount,
    popularColors: colorCount,
    topSelling: products.sort((a, b) => (b.purchaseCount || b.reviews * 3) - (a.purchaseCount || a.reviews * 3)).slice(0, 5).map(p => ({ id: p.id, name: p.name, sales: p.purchaseCount || p.reviews * 3 })),
    topSearched: ['black t-shirt', 'leather jacket', 'formal shirt', 'jeans', 'white sneakers'],
    topImageSearches: 12,
    avgRating: (products.reduce((s, p) => s + p.rating, 0) / products.length).toFixed(1)
  })
}
