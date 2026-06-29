import React, { useState } from "react";
import { useParams, Navigate, useNavigate } from "react-router-dom";
import { getProductById, getCategoryBySlug, categories } from "../data/products";
import { useCart } from "../context/CartContext";
import QuantitySelector from "../components/QuantitySelector";

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= Math.round(rating) ? "text-amber-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.951-.69l1.286-3.957z" />
        </svg>
      ))}
      <span className="text-sm font-semibold text-brand-700 ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const { getItem, addItem, updateQuantity } = useCart();

  const [localQty, setLocalQty] = useState(1);
  const cartItem = getItem(id);
  const inCart = !!cartItem;

  if (!product) return <Navigate to="/" replace />;

  const category = categories.find((c) => c.id === product.categoryId);

  function handleAddToCart() {
    if (inCart) {
      updateQuantity(product.id, cartItem.quantity + localQty);
    } else {
      addItem(product, localQty);
    }
    navigate("/cart");
  }

  return (
    <div className="page-enter max-w-2xl mx-auto">
      {/* Product emoji hero */}
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center h-56">
        <span className="text-8xl select-none" role="img" aria-label={product.name}>
          {product.emoji}
        </span>
        {product.badge && (
          <span className="absolute top-4 left-4 bg-brand-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        {product.organic && (
          <span className="absolute top-4 right-4 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
            🌿 Organic
          </span>
        )}
      </div>

      {/* Details */}
      <div className="px-4 py-5 space-y-5">
        {/* Breadcrumb */}
        {category && (
          <button
            onClick={() => navigate(`/category/${category.slug}`)}
            className="flex items-center gap-1 text-xs text-brand-500 font-medium"
          >
            <span>{category.emoji}</span>
            <span>{category.name}</span>
            <span className="text-gray-300">›</span>
          </button>
        )}

        {/* Name + price */}
        <div className="flex items-start justify-between gap-3">
          <h1 className="font-bold text-xl text-brand-700 leading-tight flex-1">
            {product.name}
          </h1>
          <div className="text-right shrink-0">
            <p className="font-bold text-2xl text-brand-700">${product.price.toFixed(2)}</p>
            <p className="text-xs text-gray-400">per {product.unit}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-xs text-gray-400">({product.reviews} reviews)</span>
        </div>

        {/* Meta pills */}
        <div className="flex flex-wrap gap-2">
          <span className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full">
            📍 {product.origin}
          </span>
          <span className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full">
            ⚖️ {product.weight}
          </span>
          {product.organic && (
            <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
              🌿 Certified Organic
            </span>
          )}
        </div>

        {/* Divider */}
        <hr className="border-gray-100" />

        {/* Description */}
        <div>
          <h2 className="font-semibold text-brand-700 mb-2">About this product</h2>
          <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
        </div>

        <hr className="border-gray-100" />

        {/* Quantity + add */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-brand-700">Quantity</span>
            <QuantitySelector
              quantity={localQty}
              onIncrease={() => setLocalQty((q) => q + 1)}
              onDecrease={() => setLocalQty((q) => Math.max(1, q - 1))}
            />
          </div>

          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>Subtotal</span>
            <span className="font-semibold text-brand-700">
              ${(product.price * localQty).toFixed(2)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="btn-primary w-full text-center"
          >
            {inCart
              ? `Add ${localQty} more to Cart`
              : `Add ${localQty} to Cart — $${(product.price * localQty).toFixed(2)}`}
          </button>

          {inCart && (
            <p className="text-center text-xs text-gray-400">
              Already in cart: {cartItem.quantity} × {product.name}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
