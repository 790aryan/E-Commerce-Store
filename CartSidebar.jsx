import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function CartSidebar() {
  const { items, open, totalItems, totalPrice, dispatch } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const handleCheckout = async () => {
    if (!items.length) return;
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
          customer: { name: "Guest User", email: "guest@shopwave.com" },
        }),
      });
      const data = await res.json();
      if (data.success) {
        setOrderId(data.data.id);
        setOrderPlaced(true);
        dispatch({ type: "CLEAR_CART" });
        setTimeout(() => {
          setOrderPlaced(false);
          dispatch({ type: "CLOSE_CART" });
        }, 3000);
      }
    } catch {
      alert("Order failed. Make sure the backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-charcoal/40 z-40 backdrop-blur-sm"
          onClick={() => dispatch({ type: "CLOSE_CART" })}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-cream z-50 flex flex-col shadow-2xl cart-panel ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-sand">
          <h2 className="font-display text-xl font-bold text-charcoal">
            Cart {totalItems > 0 && <span className="text-stone text-base font-body font-normal">({totalItems})</span>}
          </h2>
          <button
            onClick={() => dispatch({ type: "CLOSE_CART" })}
            className="p-2 hover:bg-sand rounded-full transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {orderPlaced ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="font-display font-bold text-xl text-charcoal">Order Placed!</p>
                <p className="text-stone text-sm mt-1">Order #{orderId} confirmed</p>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-3">
              <svg className="w-14 h-14 text-sand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 14H4L5 9z" />
              </svg>
              <p className="font-body text-stone text-lg">Your cart is empty</p>
              <button
                onClick={() => dispatch({ type: "CLOSE_CART" })}
                className="text-sm font-body font-medium text-charcoal underline underline-offset-4"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 py-4 border-b border-sand">
                  <img src={item.image} alt={item.name} className="w-18 h-18 object-cover bg-sand w-20 h-20 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-body font-semibold text-charcoal text-sm leading-snug">{item.name}</p>
                    <p className="text-stone text-xs mt-0.5">{item.category}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-sand">
                        <button
                          onClick={() => dispatch({ type: "UPDATE_QTY", payload: { id: item.id, qty: item.quantity - 1 } })}
                          className="w-7 h-7 flex items-center justify-center text-stone hover:text-charcoal hover:bg-sand transition-colors"
                        >−</button>
                        <span className="w-8 text-center text-sm font-body font-medium">{item.quantity}</span>
                        <button
                          onClick={() => dispatch({ type: "UPDATE_QTY", payload: { id: item.id, qty: item.quantity + 1 } })}
                          className="w-7 h-7 flex items-center justify-center text-stone hover:text-charcoal hover:bg-sand transition-colors"
                        >+</button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-body font-bold text-charcoal">${(item.price * item.quantity).toFixed(2)}</span>
                        <button
                          onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item.id })}
                          className="text-stone hover:text-ember transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !orderPlaced && (
          <div className="px-6 py-5 border-t border-sand space-y-4">
            <div className="flex justify-between font-body">
              <span className="text-stone">Subtotal</span>
              <span className="font-bold text-charcoal">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-body text-sm text-stone">
              <span>Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
            <div className="flex justify-between font-body font-bold text-charcoal text-lg border-t border-sand pt-3">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full bg-charcoal text-cream py-3.5 font-body font-semibold tracking-wide hover:bg-ember transition-colors duration-300 disabled:opacity-60"
            >
              {loading ? "Placing Order..." : "Place Order →"}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
