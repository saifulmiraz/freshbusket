import React, { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { getCategoryBySlug, getProductsByCategory } from "../data/products";
import ProductCard from "../components/ProductCard";

const SORT_OPTIONS = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export default function CategoryPage() {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug);
  const [sort, setSort] = useState("default");
  const [organicOnly, setOrganicOnly] = useState(false);

  if (!category) return <Navigate to="/" replace />;

  let items = getProductsByCategory(category.id);
  if (organicOnly) items = items.filter((p) => p.organic);
  if (sort === "price-asc") items = [...items].sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") items = [...items].sort((a, b) => b.price - a.price);
  else if (sort === "rating") items = [...items].sort((a, b) => b.rating - a.rating);

  return (
    <div className="page-enter max-w-2xl mx-auto">
      {/* Category hero */}
      <div className={`bg-gradient-to-br ${category.color} px-4 pt-5 pb-6`}>
        <span className="text-6xl block mb-2" role="img" aria-label={category.name}>
          {category.emoji}
        </span>
        <h1 className="font-bold text-2xl text-brand-700 mb-1">{category.name}</h1>
        <p className="text-gray-600 text-sm">{category.description}</p>
      </div>

      {/* Filter bar */}
      <div className="px-4 py-3 bg-white border-b border-gray-100 flex items-center gap-3 sticky top-14 z-30">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="flex-1 bg-gray-100 rounded-xl px-3 py-2 text-sm font-medium text-brand-700 border-0 outline-none appearance-none cursor-pointer"
          aria-label="Sort products"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <button
          onClick={() => setOrganicOnly((v) => !v)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors shrink-0 ${
            organicOnly
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          <span>🌿</span>
          <span>Organic</span>
        </button>
      </div>

      {/* Products */}
      <div className="px-4 py-5">
        {items.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-5xl block mb-3">🔍</span>
            <p className="font-semibold text-brand-700 mb-1">No products match</p>
            <p className="text-sm text-gray-500">Try removing the organic filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
