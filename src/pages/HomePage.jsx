import React from "react";
import { useNavigate } from "react-router-dom";
import { categories, products } from "../data/products";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import FulfillmentToggle from "../components/FulfillmentToggle";
import { useCart } from "../context/CartContext";

export default function HomePage() {
  const navigate = useNavigate();
  const { fulfillment } = useCart();

  // Featured = top 6 best-rated
  const featured = [...products]
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, 6);

  return (
    <div className="page-enter max-w-2xl mx-auto">
      {/* Hero banner */}
      <div className="bg-brand-700 text-white px-4 pt-6 pb-8">
        <p className="section-label text-brand-300 mb-1">Good to see you 👋</p>
        <h1 className="text-2xl font-bold mb-1">What are you shopping for today?</h1>
        <p className="text-brand-200 text-sm mb-5">
          {fulfillment.mode === "pickup"
            ? "Ready for pickup — choose your time below."
            : "We deliver to your door — fast and fresh."}
        </p>
        {/* Fulfillment toggle embedded in hero */}
        <div className="bg-white/10 rounded-2xl p-1">
          <FulfillmentToggle />
        </div>
      </div>

      {/* Free delivery banner */}
      {fulfillment.mode === "delivery" && (
        <div className="bg-amber-50 border-b border-amber-100 px-4 py-2.5 flex items-center gap-2">
          <span className="text-amber-500 text-lg">🚚</span>
          <p className="text-sm text-amber-800 font-medium">
            Free delivery on orders over $50
          </p>
        </div>
      )}

      <div className="px-4 py-6 space-y-8">
        {/* Categories grid */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-brand-700 text-lg">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </section>

        {/* Featured products */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-brand-700 text-lg">Top Picks</h2>
            <button
              onClick={() => navigate("/category/fresh-fruit")}
              className="text-sm text-brand-500 font-medium"
            >
              See all →
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Bulk boxes promo */}
        <section>
          <button
            onClick={() => navigate("/category/bulk-boxes")}
            className="w-full bg-gradient-to-r from-brand-700 to-brand-600 text-white rounded-2xl p-5 text-left active:scale-[0.98] transition-transform"
          >
            <span className="text-4xl mb-2 block">📦</span>
            <h3 className="font-bold text-lg mb-1">Bulk Boxes</h3>
            <p className="text-brand-200 text-sm">
              Save more with wholesale quantities — perfect for families and meal prep.
            </p>
            <span className="inline-block mt-3 bg-amber-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              Shop Bulk Deals →
            </span>
          </button>
        </section>
      </div>
    </div>
  );
}
