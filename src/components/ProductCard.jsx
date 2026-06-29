import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import QuantitySelector from "./QuantitySelector";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { getItem, addItem, updateQuantity } = useCart();
  const cartItem = getItem(product.id);
  const quantity = cartItem?.quantity ?? 0;

  function handleAdd(e) {
    e.stopPropagation();
    addItem(product, 1);
  }

  function handleIncrease(e) {
    e.stopPropagation();
    updateQuantity(product.id, quantity + 1);
  }

  function handleDecrease(e) {
    e.stopPropagation();
    updateQuantity(product.id, quantity - 1);
  }

  return (
    <div
      className="card cursor-pointer group active:scale-[0.98] transition-transform duration-100"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Emoji area */}
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center h-28 rounded-t-2xl">
        <span className="text-5xl select-none" role="img" aria-label={product.name}>
          {product.emoji}
        </span>
        {product.badge && (
          <span className="absolute top-2 left-2 bg-brand-700 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
            {product.badge}
          </span>
        )}
        {product.organic && (
          <span className="absolute top-2 right-2 bg-green-100 text-green-700 text-[10px] font-semibold px-2 py-0.5 rounded-full">
            Organic
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs text-gray-400 mb-0.5">{product.origin}</p>
        <h3 className="font-semibold text-brand-700 text-sm leading-tight line-clamp-2 mb-2">
          {product.name}
        </h3>

        {/* Price row */}
        <div className="flex items-end justify-between gap-1">
          <div>
            <span className="font-bold text-brand-700 text-base">${product.price.toFixed(2)}</span>
            <span className="text-gray-400 text-xs ml-1">/ {product.unit}</span>
          </div>

          {/* Add / qty */}
          {quantity === 0 ? (
            <button
              onClick={handleAdd}
              className="bg-brand-700 hover:bg-brand-800 text-white w-8 h-8 rounded-xl flex items-center justify-center font-bold text-lg active:scale-90 transition-all shrink-0"
              aria-label={`Add ${product.name} to cart`}
            >
              +
            </button>
          ) : (
            <QuantitySelector
              quantity={quantity}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              size="sm"
            />
          )}
        </div>
      </div>
    </div>
  );
}
