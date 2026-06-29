import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import QuantitySelector from "../components/QuantitySelector";
import FulfillmentToggle from "../components/FulfillmentToggle";

export default function CartPage() {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeItem, subtotal, deliveryFee, tax, total, fulfillment, itemCount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="page-enter max-w-2xl mx-auto px-4 py-16 text-center">
        <span className="text-7xl block mb-4" role="img" aria-label="empty cart">🛒</span>
        <h2 className="font-bold text-xl text-brand-700 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 text-sm mb-6">Add some fresh items to get started.</p>
        <Link to="/" className="btn-brand inline-block">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="page-enter max-w-2xl mx-auto">
      {/* Header */}
      <div className="px-4 pt-5 pb-3">
        <h1 className="font-bold text-xl text-brand-700">
          Your Cart ({itemCount} {itemCount === 1 ? "item" : "items"})
        </h1>
      </div>

      {/* Fulfillment toggle */}
      <div className="px-4 mb-4">
        <div className="card p-3">
          <p className="text-xs text-gray-500 mb-2 font-medium">How do you want to receive your order?</p>
          <FulfillmentToggle />
          {fulfillment.mode === "delivery" && deliveryFee === 0 && (
            <p className="text-xs text-green-600 font-medium mt-2 text-center">
              ✅ Free delivery on this order!
            </p>
          )}
          {fulfillment.mode === "delivery" && deliveryFee > 0 && (
            <p className="text-xs text-amber-600 mt-2 text-center">
              Add ${(50 - subtotal).toFixed(2)} more for free delivery
            </p>
          )}
        </div>
      </div>

      {/* Cart items */}
      <div className="px-4 space-y-3 mb-4">
        {cart.map((item) => (
          <div key={item.id} className="card p-3 flex items-center gap-3">
            <span className="text-3xl shrink-0" role="img" aria-label={item.name}>
              {item.emoji}
            </span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-brand-700 leading-tight truncate">{item.name}</p>
              <p className="text-xs text-gray-400 mt-0.5">
                ${item.price.toFixed(2)} / {item.unit}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <p className="font-bold text-sm text-brand-700">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <QuantitySelector
                quantity={item.quantity}
                onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                size="sm"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Order summary */}
      <div className="px-4 mb-4">
        <div className="card p-4 space-y-2">
          <h3 className="font-semibold text-brand-700 mb-3">Order Summary</h3>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">
              {fulfillment.mode === "delivery" ? "Delivery fee" : "Pickup fee"}
            </span>
            <span className={`font-medium ${deliveryFee === 0 ? "text-green-600" : ""}`}>
              {fulfillment.mode === "pickup" ? "Free" : deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Estimated tax (8.75%)</span>
            <span className="font-medium">${tax.toFixed(2)}</span>
          </div>
          <hr className="border-gray-100 my-1" />
          <div className="flex justify-between">
            <span className="font-bold text-brand-700">Total</span>
            <span className="font-bold text-brand-700 text-lg">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Checkout CTA */}
      <div className="px-4 pb-8 space-y-3">
        <button
          onClick={() => navigate("/checkout")}
          className="btn-primary w-full"
        >
          Proceed to Checkout — ${total.toFixed(2)}
        </button>
        <Link to="/" className="btn-ghost w-full text-center block">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
