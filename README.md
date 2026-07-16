# LuxeThread — AI-Powered Fashion Platform

A premium full-stack e-commerce clothing store enhanced with AI-powered visual search, smart NLP search, personalized recommendations, and advanced product discovery.

---

## Features

### 🤖 AI Features
- **Visual Search** — Upload any clothing image (camera, gallery, or file). AI detects color, pattern, category, and finds visually similar products with confidence scores.
- **Smart NLP Search** — Natural language queries like *"black leather jacket under $200"* or *"red floral dress for party"*. AI understands color, category, gender, occasion, price range, and material.
- **Personalized Recommendations** — Complete the Look, Similar Products, Customers Also Viewed on every product page.
- **AI Review Summary** — Automatically summarized Pros, Cons, and Overall rating from customer reviews.
- **Trending Dashboard** — Most Viewed, Best Sellers, Top Rated, Trending Today, Recently Added, Most Purchased.

### 🛍️ Shopping
- Product catalog with 20+ items across 6 categories (Tops, Bottoms, Outerwear, Dresses, Shoes, Accessories)
- Quick Add with size & color selection on hover
- Shopping cart with promo codes, quantity control, and order summary
- Full checkout flow with shipping & payment form
- Order success confirmation page
- Wishlist — save items, move to cart, see discount badges

### 🔍 Advanced Filters
Category · Gender · Material · Occasion · Pattern · Fit · Season · Price Range · Sort options — with active filter chips and infinite scroll.

### 🖼️ Product Detail
- Image zoom on hover (2× magnification)
- Multiple product images with thumbnail selector
- Size & color selection
- Estimated delivery date
- Stock availability & return policy
- Wishlist toggle

### 🌙 UI/UX
- Dark / Light mode toggle (persisted)
- Skeleton loading states
- Responsive layout (mobile + desktop)
- Glassmorphism cards
- Smooth hover animations

### 🛠️ Admin Panel
- Add / delete products
- View orders
- **AI Analytics tab** — Top selling products, most searched terms, category distribution, stats overview

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, TailwindCSS 3 |
| Routing | React Router DOM 6 |
| State | Zustand + React Context (Cart) |
| HTTP | Axios |
| Backend | Node.js, Express 4 |
| AI Engine | Pure JS — TF-IDF cosine similarity, NLP parser |
| Storage | In-memory (runtime) + localStorage (cart, wishlist, recently viewed) |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repo
git clone <your-repo-url>
cd Clothing_website

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running Locally

Open two terminals:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

---

## Project Structure

```
Clothing_website/
├── backend/
│   ├── data/
│   │   └── mockData.js          # 20+ products with rich attributes
│   └── src/
│       ├── controllers/
│       │   ├── aiController.js          # AI search, recommendations, trending
│       │   ├── productController.js     # CRUD + search
│       │   ├── cartController.js
│       │   ├── orderController.js
│       │   ├── userController.js
│       │   ├── adminController.js
│       │   └── wishlistController.js
│       ├── routes/
│       │   ├── ai.js            # /ai/smart-search, /ai/visual-search, etc.
│       │   ├── products.js
│       │   ├── cart.js
│       │   ├── orders.js
│       │   ├── users.js
│       │   ├── admin.js
│       │   └── wishlist.js
│       └── server.js
└── frontend/
    └── src/
        ├── components/
        │   ├── Navbar.jsx           # Smart search + AI visual search buttons
        │   ├── ProductCard.jsx      # Wishlist toggle, discount badge, brand
        │   ├── AISearchModal.jsx    # Upload/camera AI search modal
        │   ├── SmartSearchBar.jsx   # NLP search overlay
        │   ├── Footer.jsx
        │   ├── ProductSkeleton.jsx
        │   └── Toast.jsx
        ├── pages/
        │   ├── HomePage.jsx              # Hero, trending, recently viewed
        │   ├── ProductsPage.jsx          # Advanced filters + infinite scroll
        │   ├── ProductDetailPage.jsx     # Zoom, reviews, recommendations
        │   ├── CartPage.jsx
        │   ├── CheckoutPage.jsx
        │   ├── OrderSuccessPage.jsx
        │   ├── AdminPage.jsx             # + AI analytics tab
        │   ├── AISearchResultsPage.jsx   # Visual + NLP search results
        │   ├── WishlistPage.jsx
        │   └── TrendingPage.jsx
        ├── context/
        │   └── CartContext.jsx
        └── hooks/
            ├── useCart.js
            ├── useTheme.js
            └── useAPI.js
```

---

## API Endpoints

### Products
| Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | All products (with filters) |
| GET | `/products/:id` | Single product |
| GET | `/products/search?q=` | Basic search |

### AI
| Method | Endpoint | Description |
|---|---|---|
| GET | `/ai/smart-search?q=` | NLP-powered search |
| POST | `/ai/visual-search` | Image attribute matching |
| GET | `/ai/recommendations/:id` | Similar + complete the look |
| GET | `/ai/trending` | Trending dashboard data |
| GET | `/ai/admin-analytics` | Admin AI analytics |

### Other
| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/login` | Login |
| POST | `/users/register` | Register |
| POST | `/cart/add` | Add to cart |
| POST | `/orders/create` | Create order |
| POST | `/orders/payment` | Process payment |
| POST | `/wishlist/add` | Add to wishlist |
| GET | `/wishlist/:userId` | Get wishlist |

---

## License

MIT
