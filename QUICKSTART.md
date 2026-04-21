# Quick Start Guide

## 🚀 Start the Application in 5 Minutes

### Step 1: Start Backend Server
```bash
cd backend
npm install
npm start
```
✅ Backend running at `http://localhost:5000`

### Step 2: Start Frontend (New Terminal)
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend running at `http://localhost:5173`

### Step 3: Open in Browser
Open `http://localhost:5173` in your browser

---

## 📋 Quick Test Workflow

### Test as Customer:
1. Click on products in navbar or "Shop Now" button
2. Browse products with filters
3. Click on a product to view details
4. Add to cart (Quick Add or Detail Page)
5. Go to Cart (cart icon in navbar)
6. Apply promo code: **WELCOME10** (10% discount)
7. Proceed to Checkout
8. Fill in form and use test card:
   - **Card:** 4111111111111111
   - **Date:** 12/25
   - **CVV:** 123
9. Complete Order and see success page

### Test as Admin:
1. Click "Admin" in navbar
2. Go to "Manage Products" tab
3. Add a new product:
   - Name: Your Product Name
   - Category: Choose one
   - Price: Any amount
   - Description: Any text
4. Click "Add Product"
5. Delete products using Delete button
6. View Orders in "View Orders" tab

### Test Dark Mode:
- Click the moon icon in navbar
- Toggle between light and dark themes
- Theme persists across sessions

---

## 🛍️ Available Products

The store comes pre-loaded with 10 products:

| Name | Price | Category |
|------|-------|----------|
| Premium Black T-Shirt | $49.99 | Tops |
| Elegant White Dress Shirt | $79.99 | Tops |
| Slim Fit Black Jeans | $89.99 | Bottoms |
| Oversized Beige Sweater | $99.99 | Tops |
| Classic Leather Jacket | $249.99 | Outerwear |
| High-Waisted Trousers | $79.99 | Bottoms |
| Striped Long Sleeve Shirt | $59.99 | Tops |
| Minimalist Linen Pants | $69.99 | Bottoms |
| Wool Blend Coat | $199.99 | Outerwear |
| Denim Jacket | $109.99 | Outerwear |

---

## 🎮 Features to Explore

### Home Page (`/`)
- ✨ Hero banner
- 🎨 Featured collections
- ⭐ Best sellers section
- 📦 Shipping info, quality, returns

### Products Page (`/products`)
- 🔍 Search functionality
- 🏷️ Category filters (All, Tops, Bottoms, Outerwear)
- 💰 Price range slider
- 📊 Sort options (Newest, Price, Rating)
- ⚡ Quick add to cart
- 🌟 Product ratings and reviews

### Product Details (`/product/:id`)
- 🖼️ Image gallery with thumbnails
- 📐 Size selection
- 🎨 Color options
- 📝 Product specifications
- ⭐ Ratings and reviews

### Shopping Cart (`/cart`)
- 🛒 Review all items
- ➕➖ Adjust quantities
- 🗑️ Remove items
- 🎟️ Apply promo codes
- 📊 Order summary with tax
- 💳 Proceed to checkout

### Checkout (`/checkout`)
- 📮 Shipping address form
- 💳 Payment information
- 📋 Order review
- ✅ Order confirmation

### Admin Panel (`/admin`)
- ➕ Add new products
- ❌ Delete products
- 📊 View all orders

### Dark Mode
- 🌙 Toggle in navbar
- 🎨 Works everywhere
- 💾 Saved preference

---

## 📊 Sample API Calls

### Get All Products
```bash
curl http://localhost:5000/products
```

### Filter Products
```bash
curl "http://localhost:5000/products?category=tops&minPrice=50&maxPrice=150&sort=price-low"
```

### Search Products
```bash
curl "http://localhost:5000/products/search?q=shirt"
```

### Add to Cart
```bash
curl -X POST http://localhost:5000/cart/add \
  -H "Content-Type: application/json" \
  -d '{"userId":"demo-user","productId":"prod-1","quantity":1,"size":"M","color":"Black","price":49.99}'
```

---

## 🔧 Troubleshooting

### Backend Won't Start
```bash
# Check if port 5000 is in use
# Try a different port or kill process using 5000
```

### Frontend Shows "Cannot find backend"
- Ensure backend is running
- Check backend URL in browser console
- Try `http://localhost:5000/health`

### Port Already in Use
```bash
# Frontend: Change vite.config.js port
# Backend: Change .env PORT

# Or kill the process:
lsof -i :5000  # Find process
kill -9 <PID>  # Kill it
```

### Nothing Loads
- Clear browser cache and localStorage
- Hard refresh: Ctrl+Shift+R (Windows) / Cmd+Shift+R (Mac)
- Restart both servers

---

## 📁 File Locations

```
Clothing_website/
├── Frontend files: frontend/src/
├── Backend files: backend/src/
├── Sample data: backend/data/mockData.js
├── Configuration: frontend/vite.config.js, backend/.env
└── Docs: README.md, frontend/SETUP.md, backend/SETUP.md
```

---

## 💡 Pro Tips

1. **Test Payment:** Use any future date for card expiry
2. **Promo Code:** Try "WELCOME10" for 10% discount
3. **Mobile View:** Open DevTools → Toggle device toolbar (F12)
4. **API Testing:** Use Postman or curl commands
5. **LocalStorage:** Check DevTools → Application → Local Storage
6. **Console Logs:** Check browser console for debugging

---

## 🎯 What's Included

✅ Complete frontend (React + Tailwind)
✅ Complete backend (Express.js)
✅ 10 sample products pre-loaded
✅ Shopping cart with persistence
✅ Checkout and payment simulation
✅ Admin panel for product management
✅ Dark mode support
✅ Responsive design
✅ Loading skeletons
✅ Toast notifications
✅ Glassmorphism design
✅ Smooth animations
✅ Search and filters
✅ Order tracking

---

## 📞 Support

All files are well-commented and structured. Check:
- Main README.md for overview
- frontend/SETUP.md for detailed frontend guide
- backend/SETUP.md for detailed backend guide
- Code comments in source files

---

**Ready to shop? Visit http://localhost:5173! 🛍️**
