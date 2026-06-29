import React from "react";
import { useNavigate } from "react-router-dom";
import { getProductsByCategory } from "../data/products";

export default function CategoryCard({ category }) {
  const navigate = useNavigate();
  const count = getProductsByCategory(category.id).length;

  return (
    <button
      onClick={() => navigate(`/category/${category.slug}`)}
      className={`card bg-gradient-to-br ${category.color} border border-white/60 p-4 flex flex-col items-start gap-2 active:scale-[0.97] transition-transform duration-100 text-left w-full`}
    >
      <span className="text-4xl" role="img" aria-label={category.name}>
        {category.emoji}
      </span>
      <div>
        <h3 className="font-bold text-brand-700 text-sm leading-tight">{category.name}</h3>
        <p className="text-xs text-gray-500 mt-0.5">{count} items</p>
      </div>
    </button>
  );
}
