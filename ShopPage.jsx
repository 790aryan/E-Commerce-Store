import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

const SORT_OPTIONS = [
  { value: "", label: "Default" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export default function ShopPage({ search }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);

  // Fetch categories
  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((d) => d.success && setCategories(d.data))
      .catch(() => {});
  }, []);

  // Fetch stats
  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((d) => d.success && setStats(d.data))
      .catch(() => {});
  }, []);

  // Fetch products
  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (activeCategory !== "All") params.set("category", activeCategory);
    if (search) params.set("search", search);
    if (sort) params.set("sort", sort);

    fetch(`/api/products?${params}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success) setProducts(d.data);
        else setError("Failed to load products");
        setLoading(false);
      })
      .catch(() => {
        setError("Cannot connect to server. Make sure the backend is running on port 5000.");
        setLoading(false);
      });
  }, [activeCategory, search, sort]);

  return (
    <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Stats Bar */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Products", value: stats.totalProducts },
            { label: "Categories", value: stats.categories },
            { label: "Orders", value: stats.totalOrders },
            { label: "Revenue", value: `$${stats.revenue}` },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-sand p-4 text-center">
              <p className="font-display font-bold text-2xl text-charcoal">{s.value}</p>
              <p className="text-stone text-xs uppercase tracking-widest mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-8">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 text-sm font-body font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-charcoal text-cream"
                  : "bg-white border border-sand text-stone hover:border-charcoal hover:text-charcoal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-stone font-body hidden sm:block">Sort by:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-white border border-sand text-charcoal text-sm font-body px-3 py-1.5 outline-none focus:border-charcoal cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results info */}
      {!loading && !error && (
        <p className="text-sm text-stone font-body mb-6">
          {products.length === 0
            ? "No products found"
            : `Showing ${products.length} product${products.length > 1 ? "s" : ""}${search ? ` for "${search}"` : ""}`}
        </p>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="bg-white animate-pulse">
              <div className="aspect-[4/3] bg-sand" />
              <div className="p-4 space-y-2">
                <div className="h-3 bg-sand w-1/4 rounded" />
                <div className="h-4 bg-sand w-3/4 rounded" />
                <div className="h-3 bg-sand w-full rounded" />
                <div className="h-3 bg-sand w-2/3 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-20 bg-white border border-sand">
          <svg className="w-12 h-12 text-ember mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p className="font-body text-charcoal font-medium">{error}</p>
          <p className="text-stone text-sm mt-1">Run <code className="bg-sand px-2 py-0.5 text-xs">node server/index.js</code> to start the backend</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
