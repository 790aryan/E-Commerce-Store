import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import CartSidebar from "./components/CartSidebar";
import Hero from "./components/Hero";
import ShopPage from "./pages/ShopPage";
import Footer from "./components/Footer";

export default function App() {
  const [search, setSearch] = useState("");

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar onSearch={setSearch} search={search} />
        <CartSidebar />
        <main className="flex-1">
          <Hero />
          <ShopPage search={search} />
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}
