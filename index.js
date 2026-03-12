const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ─── IN-MEMORY DATABASE ───────────────────────────────────

let products = [
  { id: 1, name: "Minimal Leather Sneaker", category: "Footwear", price: 129.99, originalPrice: 179.99, rating: 4.8, reviews: 142, stock: 15, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", badge: "Sale", description: "Handcrafted premium leather sneakers with cushioned sole." },
  { id: 2, name: "Oversized Linen Shirt", category: "Clothing", price: 89.99, originalPrice: null, rating: 4.6, reviews: 89, stock: 30, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80", badge: "New", description: "Breathable 100% linen oversized shirt, perfect for all seasons." },
  { id: 3, name: "Ceramic Pour-Over Set", category: "Kitchen", price: 64.99, originalPrice: null, rating: 4.9, reviews: 211, stock: 8, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80", badge: "Bestseller", description: "Handmade ceramic pour-over coffee set with matching mug." },
  { id: 4, name: "Wool Blend Trench Coat", category: "Clothing", price: 249.99, originalPrice: 349.99, rating: 4.7, reviews: 65, stock: 5, image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&q=80", badge: "Sale", description: "Classic double-breasted trench coat in premium wool blend." },
  { id: 5, name: "Matte Black Water Bottle", category: "Accessories", price: 34.99, originalPrice: null, rating: 4.5, reviews: 320, stock: 50, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80", badge: null, description: "18oz insulated stainless steel bottle, keeps cold 24hrs." },
  { id: 6, name: "Canvas Tote Bag", category: "Accessories", price: 44.99, originalPrice: null, rating: 4.4, reviews: 178, stock: 25, image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=500&q=80", badge: "New", description: "Heavy-duty canvas tote with interior zip pocket." },
  { id: 7, name: "Leather Watch Strap", category: "Accessories", price: 29.99, originalPrice: 44.99, rating: 4.7, reviews: 95, stock: 40, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", badge: "Sale", description: "Genuine Italian leather watch strap, 20mm universal fit." },
  { id: 8, name: "Scented Soy Candle", category: "Home", price: 28.99, originalPrice: null, rating: 4.8, reviews: 430, stock: 60, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500&q=80", badge: "Bestseller", description: "Hand-poured soy wax candle, 40hr burn time, cedarwood scent." },
];

let orders = [];
let nextOrderId = 1001;

// ─── PRODUCT ROUTES ───────────────────────────────────────

// GET /api/products — list all, supports ?category=, ?search=, ?sort=price_asc|price_desc|rating
app.get("/api/products", (req, res) => {
  let result = [...products];

  if (req.query.category && req.query.category !== "All") {
    result = result.filter((p) => p.category === req.query.category);
  }
  if (req.query.search) {
    const q = req.query.search.toLowerCase();
    result = result.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }
  if (req.query.sort === "price_asc") result.sort((a, b) => a.price - b.price);
  if (req.query.sort === "price_desc") result.sort((a, b) => b.price - a.price);
  if (req.query.sort === "rating") result.sort((a, b) => b.rating - a.rating);

  res.json({ success: true, count: result.length, data: result });
});

// GET /api/products/:id
app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });
  res.json({ success: true, data: product });
});

// GET /api/categories
app.get("/api/categories", (req, res) => {
  const cats = ["All", ...new Set(products.map((p) => p.category))];
  res.json({ success: true, data: cats });
});

// ─── ORDER ROUTES ─────────────────────────────────────────

// POST /api/orders — place an order
app.post("/api/orders", (req, res) => {
  const { items, customer } = req.body;
  if (!items || !items.length || !customer)
    return res.status(400).json({ success: false, message: "Items and customer info required" });

  const total = items.reduce((sum, i) => {
    const p = products.find((p) => p.id === i.productId);
    return p ? sum + p.price * i.quantity : sum;
  }, 0);

  const order = {
    id: nextOrderId++,
    customer,
    items,
    total: total.toFixed(2),
    status: "Confirmed",
    placedAt: new Date().toISOString(),
  };
  orders.push(order);
  res.status(201).json({ success: true, data: order });
});

// GET /api/orders/:id
app.get("/api/orders/:id", (req, res) => {
  const order = orders.find((o) => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ success: false, message: "Order not found" });
  res.json({ success: true, data: order });
});

// ─── STATS ────────────────────────────────────────────────
app.get("/api/stats", (req, res) => {
  res.json({
    success: true,
    data: {
      totalProducts: products.length,
      totalOrders: orders.length,
      categories: [...new Set(products.map((p) => p.category))].length,
      revenue: orders.reduce((s, o) => s + parseFloat(o.total), 0).toFixed(2),
    },
  });
});

app.listen(PORT, () => {
  console.log(`\n🚀 ShopWave API running → http://localhost:${PORT}`);
  console.log("Endpoints:");
  console.log("  GET  /api/products  (+ ?category= ?search= ?sort=)");
  console.log("  GET  /api/products/:id");
  console.log("  GET  /api/categories");
  console.log("  POST /api/orders");
  console.log("  GET  /api/orders/:id");
  console.log("  GET  /api/stats\n");
});
