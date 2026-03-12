# 🛍️ ShopWave — Full Stack E-Commerce Store

A production-grade e-commerce web application built as an internship project.

## 🧰 Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Frontend    | React 18, JSX, Tailwind CSS       |
| Backend     | Node.js, Express.js               |
| HTTP Client | Fetch API                         |
| State Mgmt  | React Context API + useReducer    |
| Styling     | Tailwind CSS (utility-first)      |

---

## 📁 Project Structure

```
shopwave/
├── server/                  # Node.js Backend
│   ├── index.js             # Express server + REST API
│   └── package.json
│
└── client/                  # React Frontend
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx       # Sticky navbar with search + cart icon
    │   │   ├── Hero.jsx         # Landing hero section
    │   │   ├── ProductCard.jsx  # Product display card
    │   │   ├── CartSidebar.jsx  # Slide-in cart drawer
    │   │   └── Footer.jsx       # Footer with stack info
    │   ├── context/
    │   │   └── CartContext.jsx  # Global cart state (Context + useReducer)
    │   ├── pages/
    │   │   └── ShopPage.jsx     # Products listing with filters/sort
    │   ├── App.jsx
    │   ├── index.js
    │   └── index.css            # Tailwind + custom styles
    ├── tailwind.config.js
    └── package.json
```

---

## 🚀 Getting Started

### Step 1 — Start the Backend

```bash
cd server
npm install
npm start
```

Backend runs at → **http://localhost:5000**

### Step 2 — Start the Frontend

```bash
cd client
npm install
npm start
```

Frontend runs at → **http://localhost:3000**

> The React app proxies `/api` requests to `localhost:5000` automatically.

---

## 📡 REST API Reference

| Method | Endpoint              | Description                        |
|--------|-----------------------|------------------------------------|
| GET    | `/api/products`       | List all products                  |
| GET    | `/api/products/:id`   | Get single product by ID           |
| GET    | `/api/categories`     | Get all categories                 |
| POST   | `/api/orders`         | Place a new order                  |
| GET    | `/api/orders/:id`     | Get order by ID                    |
| GET    | `/api/stats`          | Store statistics                   |

### Query Parameters (GET /api/products)

| Param      | Example            | Description               |
|------------|--------------------|---------------------------|
| `category` | `?category=Clothing` | Filter by category       |
| `search`   | `?search=shirt`    | Search by name/category   |
| `sort`     | `?sort=price_asc`  | Sort: price_asc, price_desc, rating |

### POST /api/orders — Request Body

```json
{
  "customer": {
    "name": "John Doe",
    "email": "john@example.com"
  },
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 3, "quantity": 1 }
  ]
}
```

---

## ✨ Features

- 🛒 Add/remove/update cart items with React Context
- 🔍 Real-time search with debounced API calls
- 🏷️ Category filtering + multi-sort options
- 📦 Place orders via POST to the Express API
- 📊 Live stats dashboard (products, orders, revenue)
- 🎨 Responsive design with Tailwind CSS
- ⚡ Loading skeletons + error states
- 🔔 "Added to cart" micro-interactions

---

## 🎓 Concepts Demonstrated

- **React Hooks**: useState, useEffect, useReducer, useContext
- **REST API Design**: CRUD operations, query params, HTTP status codes
- **Component Architecture**: Reusable, single-responsibility components
- **State Management**: Global state with Context API (no Redux needed)
- **Async JavaScript**: fetch API, async/await, error handling
- **Tailwind CSS**: Utility-first responsive design, custom config
- **Node.js/Express**: Middleware, routing, in-memory data layer

---

*Built for CSE Internship Project — 4th Semester*
