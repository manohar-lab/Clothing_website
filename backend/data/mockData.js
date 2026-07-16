export const products = [
  {
    id: "prod-1", name: "Premium Black T-Shirt", category: "tops", price: 49.99, originalPrice: 59.99, rating: 4.5, reviews: 24,
    description: "Minimalist black t-shirt made from 100% organic cotton. Perfect everyday essential with premium fabric quality.",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1521515612267-f69e7a5c1a6e?w=500&h=600&fit=crop"],
    sizes: ["XS","S","M","L","XL","XXL"], colors: ["Black","White","Navy"], inStock: true, bestseller: true,
    brand: "LuxeThread", gender: "unisex", material: "Cotton", pattern: "Solid", sleeveType: "Short Sleeve", neckType: "Round Neck",
    fit: "Regular", occasion: "Casual", season: "All Season", discount: 17, tags: ["basic","essential","cotton","minimalist","everyday"],
    viewCount: 1250, purchaseCount: 340, addedDate: "2024-12-01",
    reviewList: [
      { user: "Alex M.", rating: 5, title: "Perfect fit!", text: "Best cotton tee I've owned. Soft and comfortable.", date: "2024-11-15", helpful: 12 },
      { user: "Sam K.", rating: 4, title: "Great quality", text: "Good quality but runs slightly large. Size down.", date: "2024-10-20", helpful: 8 },
      { user: "Jordan R.", rating: 5, title: "My go-to shirt", text: "Bought 3 of these. They wash well and don't shrink.", date: "2024-09-10", helpful: 15 }
    ]
  },
  {
    id: "prod-2", name: "Elegant White Dress Shirt", category: "tops", price: 79.99, originalPrice: 99.99, rating: 4.8, reviews: 42,
    description: "Classic white dress shirt with a modern silhouette. Versatile piece for casual and formal occasions.",
    images: ["https://images.unsplash.com/photo-1596203629397-e83fbc0f1b94?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1570630235261-bf01b2ceaee0?w=500&h=600&fit=crop"],
    sizes: ["XS","S","M","L","XL"], colors: ["White","Blue","Cream"], inStock: true, bestseller: true,
    brand: "LuxeThread", gender: "men", material: "Cotton Blend", pattern: "Solid", sleeveType: "Long Sleeve", neckType: "Collar",
    fit: "Slim", occasion: "Formal", season: "All Season", discount: 20, tags: ["formal","office","dress shirt","elegant","classic"],
    viewCount: 980, purchaseCount: 290, addedDate: "2024-11-15",
    reviewList: [
      { user: "Mike D.", rating: 5, title: "Office staple", text: "Perfect for work. Crisp and professional.", date: "2024-11-01", helpful: 20 },
      { user: "Chris L.", rating: 5, title: "Amazing quality", text: "The fabric feels premium. Worth every penny.", date: "2024-10-15", helpful: 14 }
    ]
  },
  {
    id: "prod-3", name: "Slim Fit Black Jeans", category: "bottoms", price: 89.99, originalPrice: 89.99, rating: 4.6, reviews: 31,
    description: "Premium slim fit jeans with superior comfort and durability. Modern cut with clean aesthetics.",
    images: ["https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1584294182926-d5b06b8e3d32?w=500&h=600&fit=crop"],
    sizes: ["28","30","32","34","36","38"], colors: ["Black","Dark Blue","Light Blue"], inStock: true, bestseller: false,
    brand: "DenimCo", gender: "men", material: "Denim", pattern: "Solid", sleeveType: "N/A", neckType: "N/A",
    fit: "Slim", occasion: "Casual", season: "All Season", discount: 0, tags: ["jeans","denim","slim fit","everyday","streetwear"],
    viewCount: 870, purchaseCount: 210, addedDate: "2024-10-20",
    reviewList: [
      { user: "Tom B.", rating: 5, title: "Perfect jeans", text: "Great stretch and comfortable all day.", date: "2024-10-05", helpful: 10 }
    ]
  },
  {
    id: "prod-4", name: "Oversized Beige Sweater", category: "tops", price: 99.99, originalPrice: 129.99, rating: 4.7, reviews: 18,
    description: "Cozy oversized sweater in soft beige. Perfect for layering during colder seasons.",
    images: ["https://images.unsplash.com/photo-1581084311519-a67f35b2f8f2?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=500&h=600&fit=crop"],
    sizes: ["XS","S","M","L","XL","XXL"], colors: ["Beige","Grey","Charcoal"], inStock: true, bestseller: true,
    brand: "CozyWear", gender: "women", material: "Wool Blend", pattern: "Solid", sleeveType: "Long Sleeve", neckType: "Crew Neck",
    fit: "Oversized", occasion: "Casual", season: "Winter", discount: 23, tags: ["cozy","warm","oversized","layering","knitwear"],
    viewCount: 1100, purchaseCount: 275, addedDate: "2024-11-01",
    reviewList: [
      { user: "Emma S.", rating: 5, title: "So cozy!", text: "Love the oversized fit. Perfect for winter.", date: "2024-11-10", helpful: 18 }
    ]
  },
  {
    id: "prod-5", name: "Classic Leather Jacket", category: "outerwear", price: 249.99, originalPrice: 299.99, rating: 4.9, reviews: 67,
    description: "Timeless genuine leather jacket. Versatile piece that elevates any outfit.",
    images: ["https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1611003228941-98852ba62227?w=500&h=600&fit=crop"],
    sizes: ["XS","S","M","L","XL"], colors: ["Black","Brown","Tan"], inStock: true, bestseller: true,
    brand: "UrbanEdge", gender: "unisex", material: "Leather", pattern: "Solid", sleeveType: "Long Sleeve", neckType: "Collar",
    fit: "Regular", occasion: "Casual", season: "Autumn", discount: 17, tags: ["leather","biker","edgy","premium","iconic"],
    viewCount: 2100, purchaseCount: 520, addedDate: "2024-09-01",
    reviewList: [
      { user: "Jake W.", rating: 5, title: "Iconic piece", text: "The leather quality is outstanding. Gets better with age.", date: "2024-10-01", helpful: 35 },
      { user: "Nina P.", rating: 5, title: "Worth the investment", text: "Expensive but worth every penny. Beautiful jacket.", date: "2024-09-20", helpful: 28 }
    ]
  },
  {
    id: "prod-6", name: "High-Waisted Trousers", category: "bottoms", price: 79.99, originalPrice: 89.99, rating: 4.5, reviews: 22,
    description: "Elegant high-waisted trousers with a tailored fit. Perfect for both office and casual wear.",
    images: ["https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop"],
    sizes: ["XS","S","M","L","XL"], colors: ["Black","Grey","Cream"], inStock: true, bestseller: false,
    brand: "LuxeThread", gender: "women", material: "Polyester Blend", pattern: "Solid", sleeveType: "N/A", neckType: "N/A",
    fit: "Tailored", occasion: "Formal", season: "All Season", discount: 11, tags: ["office","tailored","high-waisted","elegant","workwear"],
    viewCount: 650, purchaseCount: 145, addedDate: "2024-10-15",
    reviewList: []
  },
  {
    id: "prod-7", name: "Striped Long Sleeve Shirt", category: "tops", price: 59.99, originalPrice: 69.99, rating: 4.4, reviews: 15,
    description: "Timeless striped pattern in navy and white. Essential piece for any wardrobe.",
    images: ["https://images.unsplash.com/photo-1602810318383-fd5b0541e394?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1587025591033-2ecd87d66b17?w=500&h=600&fit=crop"],
    sizes: ["XS","S","M","L","XL"], colors: ["Navy","Blue","White"], inStock: true, bestseller: false,
    brand: "ClassicWear", gender: "men", material: "Cotton", pattern: "Striped", sleeveType: "Long Sleeve", neckType: "Collar",
    fit: "Regular", occasion: "Casual", season: "Spring", discount: 14, tags: ["striped","preppy","nautical","classic","casual"],
    viewCount: 430, purchaseCount: 98, addedDate: "2024-10-10",
    reviewList: []
  },
  {
    id: "prod-8", name: "Minimalist Linen Pants", category: "bottoms", price: 69.99, originalPrice: 79.99, rating: 4.6, reviews: 19,
    description: "Breathable linen pants perfect for summer. Light and comfortable with a modern fit.",
    images: ["https://images.unsplash.com/photo-1624378439385-b851e29f3537?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1594938299195-a82d6f1ea7f0?w=500&h=600&fit=crop"],
    sizes: ["XS","S","M","L","XL"], colors: ["Cream","Beige","Grey"], inStock: false, bestseller: false,
    brand: "NatureLine", gender: "unisex", material: "Linen", pattern: "Solid", sleeveType: "N/A", neckType: "N/A",
    fit: "Relaxed", occasion: "Casual", season: "Summer", discount: 13, tags: ["linen","breathable","summer","light","relaxed"],
    viewCount: 520, purchaseCount: 130, addedDate: "2024-09-15",
    reviewList: []
  },
  {
    id: "prod-9", name: "Wool Blend Coat", category: "outerwear", price: 199.99, originalPrice: 249.99, rating: 4.8, reviews: 38,
    description: "Premium wool blend coat with elegant draping. Perfect for winter elegance.",
    images: ["https://images.unsplash.com/photo-1539533057392-a14422e01dba?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1539533050487-346f1be7dee5?w=500&h=600&fit=crop"],
    sizes: ["XS","S","M","L","XL"], colors: ["Black","Charcoal","Camel"], inStock: true, bestseller: true,
    brand: "LuxeThread", gender: "women", material: "Wool Blend", pattern: "Solid", sleeveType: "Long Sleeve", neckType: "Lapel",
    fit: "Regular", occasion: "Formal", season: "Winter", discount: 20, tags: ["wool","coat","elegant","winter","premium","warm"],
    viewCount: 1500, purchaseCount: 380, addedDate: "2024-08-20",
    reviewList: [
      { user: "Lisa M.", rating: 5, title: "Stunning coat", text: "Absolutely beautiful. The wool quality is exceptional.", date: "2024-10-10", helpful: 22 }
    ]
  },
  {
    id: "prod-10", name: "Denim Jacket", category: "outerwear", price: 109.99, originalPrice: 129.99, rating: 4.5, reviews: 28,
    description: "Classic denim jacket with timeless appeal. Great for layering any outfit.",
    images: ["https://images.unsplash.com/photo-1516025108126-eeccc2e0b0b6?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1576995853950-3135dd27f172?w=500&h=600&fit=crop"],
    sizes: ["XS","S","M","L","XL"], colors: ["Light Blue","Dark Blue","Black"], inStock: true, bestseller: false,
    brand: "DenimCo", gender: "unisex", material: "Denim", pattern: "Solid", sleeveType: "Long Sleeve", neckType: "Collar",
    fit: "Regular", occasion: "Casual", season: "Autumn", discount: 15, tags: ["denim","classic","layering","versatile","casual"],
    viewCount: 780, purchaseCount: 195, addedDate: "2024-09-05",
    reviewList: []
  },
  {
    id: "prod-11", name: "Floral Summer Dress", category: "dresses", price: 89.99, originalPrice: 109.99, rating: 4.7, reviews: 35,
    description: "Beautiful floral print dress perfect for summer outings. Lightweight and flowing.",
    images: ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=600&fit=crop"],
    sizes: ["XS","S","M","L","XL"], colors: ["Red","Pink","Blue"], inStock: true, bestseller: true,
    brand: "FloraStyle", gender: "women", material: "Chiffon", pattern: "Floral", sleeveType: "Sleeveless", neckType: "V-Neck",
    fit: "A-Line", occasion: "Party", season: "Summer", discount: 18, tags: ["floral","summer","dress","feminine","elegant","date"],
    viewCount: 1800, purchaseCount: 420, addedDate: "2024-11-20",
    reviewList: [
      { user: "Rachel G.", rating: 5, title: "Gorgeous dress!", text: "So many compliments! The fabric flows beautifully.", date: "2024-11-25", helpful: 25 }
    ]
  },
  {
    id: "prod-12", name: "Athletic Performance Sneakers", category: "shoes", price: 129.99, originalPrice: 159.99, rating: 4.6, reviews: 52,
    description: "High-performance sneakers with responsive cushioning. Perfect for running and gym.",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&h=600&fit=crop"],
    sizes: ["7","8","9","10","11","12"], colors: ["White","Black","Red"], inStock: true, bestseller: true,
    brand: "SportMax", gender: "unisex", material: "Mesh/Rubber", pattern: "Solid", sleeveType: "N/A", neckType: "N/A",
    fit: "True to Size", occasion: "Sport", season: "All Season", discount: 19, tags: ["sneakers","running","athletic","gym","performance","comfortable"],
    viewCount: 2500, purchaseCount: 680, addedDate: "2024-12-05",
    reviewList: [
      { user: "David K.", rating: 5, title: "Best running shoes", text: "Amazing cushioning. My feet feel great after long runs.", date: "2024-12-10", helpful: 30 },
      { user: "Sarah L.", rating: 4, title: "Good for gym", text: "Comfortable and supportive. Slightly narrow though.", date: "2024-11-28", helpful: 12 }
    ]
  },
  {
    id: "prod-13", name: "Cashmere V-Neck Sweater", category: "tops", price: 149.99, originalPrice: 189.99, rating: 4.9, reviews: 29,
    description: "Luxurious cashmere sweater with a flattering V-neck. Ultra-soft and warm.",
    images: ["https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1434389677669-e08b4cda3a30?w=500&h=600&fit=crop"],
    sizes: ["S","M","L","XL"], colors: ["Navy","Burgundy","Cream"], inStock: true, bestseller: false,
    brand: "CashmereLux", gender: "men", material: "Cashmere", pattern: "Solid", sleeveType: "Long Sleeve", neckType: "V-Neck",
    fit: "Regular", occasion: "Casual", season: "Winter", discount: 21, tags: ["cashmere","luxury","soft","warm","premium","knitwear"],
    viewCount: 920, purchaseCount: 200, addedDate: "2024-11-10",
    reviewList: []
  },
  {
    id: "prod-14", name: "Cargo Jogger Pants", category: "bottoms", price: 69.99, originalPrice: 79.99, rating: 4.4, reviews: 33,
    description: "Modern cargo joggers with multiple pockets. Comfortable streetwear essential.",
    images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500&h=600&fit=crop"],
    sizes: ["S","M","L","XL","XXL"], colors: ["Olive","Black","Grey"], inStock: true, bestseller: false,
    brand: "StreetCore", gender: "men", material: "Cotton Twill", pattern: "Solid", sleeveType: "N/A", neckType: "N/A",
    fit: "Relaxed", occasion: "Casual", season: "All Season", discount: 13, tags: ["cargo","jogger","streetwear","comfortable","utility"],
    viewCount: 1050, purchaseCount: 280, addedDate: "2024-12-10",
    reviewList: []
  },
  {
    id: "prod-15", name: "Silk Wrap Blouse", category: "tops", price: 119.99, originalPrice: 149.99, rating: 4.8, reviews: 21,
    description: "Elegant silk wrap blouse with a flattering silhouette. Perfect for evening events.",
    images: ["https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1583846783214-7229a91b20ed?w=500&h=600&fit=crop"],
    sizes: ["XS","S","M","L"], colors: ["Burgundy","Black","Cream"], inStock: true, bestseller: false,
    brand: "SilkLine", gender: "women", material: "Silk", pattern: "Solid", sleeveType: "Long Sleeve", neckType: "V-Neck",
    fit: "Wrap", occasion: "Party", season: "All Season", discount: 20, tags: ["silk","elegant","evening","wrap","feminine","luxe"],
    viewCount: 680, purchaseCount: 155, addedDate: "2024-11-25",
    reviewList: []
  },
  {
    id: "prod-16", name: "Classic White Sneakers", category: "shoes", price: 99.99, originalPrice: 119.99, rating: 4.7, reviews: 48,
    description: "Clean white leather sneakers. Timeless design that goes with everything.",
    images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&h=600&fit=crop"],
    sizes: ["7","8","9","10","11","12"], colors: ["White","Off-White","Black"], inStock: true, bestseller: true,
    brand: "MinimalStep", gender: "unisex", material: "Leather", pattern: "Solid", sleeveType: "N/A", neckType: "N/A",
    fit: "True to Size", occasion: "Casual", season: "All Season", discount: 17, tags: ["sneakers","white","clean","minimal","versatile","classic"],
    viewCount: 3200, purchaseCount: 890, addedDate: "2024-08-01",
    reviewList: [
      { user: "Matt H.", rating: 5, title: "Perfect everyday shoe", text: "Goes with literally everything. Very comfortable.", date: "2024-09-15", helpful: 40 }
    ]
  },
  {
    id: "prod-17", name: "Leather Crossbody Bag", category: "accessories", price: 89.99, originalPrice: 109.99, rating: 4.6, reviews: 26,
    description: "Compact leather crossbody bag with multiple compartments. Stylish and practical.",
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=600&fit=crop"],
    sizes: ["One Size"], colors: ["Brown","Black","Tan"], inStock: true, bestseller: false,
    brand: "CraftLeather", gender: "women", material: "Leather", pattern: "Solid", sleeveType: "N/A", neckType: "N/A",
    fit: "N/A", occasion: "Casual", season: "All Season", discount: 18, tags: ["bag","crossbody","leather","accessory","practical","everyday"],
    viewCount: 750, purchaseCount: 180, addedDate: "2024-10-25",
    reviewList: []
  },
  {
    id: "prod-18", name: "Printed Hoodie", category: "tops", price: 79.99, originalPrice: 89.99, rating: 4.5, reviews: 37,
    description: "Comfortable cotton hoodie with modern graphic print. Streetwear essential.",
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1578768079470-0a4e37e12e4e?w=500&h=600&fit=crop"],
    sizes: ["S","M","L","XL","XXL"], colors: ["Black","Grey","Navy"], inStock: true, bestseller: true,
    brand: "StreetCore", gender: "unisex", material: "Cotton Fleece", pattern: "Graphic", sleeveType: "Long Sleeve", neckType: "Hoodie",
    fit: "Oversized", occasion: "Casual", season: "Autumn", discount: 11, tags: ["hoodie","streetwear","graphic","comfortable","urban","oversized"],
    viewCount: 1900, purchaseCount: 450, addedDate: "2024-12-01",
    reviewList: []
  },
  {
    id: "prod-19", name: "Tailored Blazer", category: "outerwear", price: 179.99, originalPrice: 219.99, rating: 4.8, reviews: 24,
    description: "Sophisticated tailored blazer for the modern professional. Sharp and structured.",
    images: ["https://images.unsplash.com/photo-1507679799987-c73d1c907174?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1593030103066-0093718e7177?w=500&h=600&fit=crop"],
    sizes: ["S","M","L","XL"], colors: ["Navy","Black","Grey"], inStock: true, bestseller: false,
    brand: "LuxeThread", gender: "men", material: "Wool Blend", pattern: "Solid", sleeveType: "Long Sleeve", neckType: "Lapel",
    fit: "Tailored", occasion: "Formal", season: "All Season", discount: 18, tags: ["blazer","formal","office","professional","sharp","tailored"],
    viewCount: 1100, purchaseCount: 260, addedDate: "2024-11-05",
    reviewList: []
  },
  {
    id: "prod-20", name: "Canvas Belt", category: "accessories", price: 34.99, originalPrice: 39.99, rating: 4.3, reviews: 14,
    description: "Durable canvas belt with brushed metal buckle. Casual and versatile.",
    images: ["https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=500&h=600&fit=crop","https://images.unsplash.com/photo-1553062407-98eeb64c6a30?w=500&h=600&fit=crop"],
    sizes: ["S","M","L","XL"], colors: ["Brown","Black","Navy"], inStock: true, bestseller: false,
    brand: "BasicGear", gender: "unisex", material: "Canvas", pattern: "Solid", sleeveType: "N/A", neckType: "N/A",
    fit: "N/A", occasion: "Casual", season: "All Season", discount: 13, tags: ["belt","canvas","accessory","basic","versatile"],
    viewCount: 320, purchaseCount: 85, addedDate: "2024-10-01",
    reviewList: []
  }
]

export const users = [
  { id: "user-1", name: "John Doe", email: "john@example.com", password: "password123", addresses: [] }
]

export const orders = [
  {
    id: "order-1", userId: "user-1",
    items: [{ productId: "prod-1", quantity: 2, size: "M", color: "Black", price: 49.99 }],
    totalPrice: 99.98, status: "delivered", createdAt: new Date("2024-04-01"), shippingAddress: "123 Main St, NY"
  }
]
