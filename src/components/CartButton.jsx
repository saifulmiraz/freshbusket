import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartButton() {
  const { itemCount, subtotal } = useCart();
  const navigate = useNavigate();
  const [bouncing, setBouncing] = useState(false);
  const prevCount = useRef(itemCount);

  useEffect(() => {
    if (itemCount !== prevCount.current && itemCount > 0) {
      setBouncing(true);
      const t = setTimeout(() => setBouncing(false), 500);
      prevCount.current = itemCount;
      return () => clearTimeout(t);
    }
    prevCount.current = itemCount;
  }, [itemCount]);

  if (itemCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 px-4 pointer-events-none">
      <button
        onClick={() => navigate("/cart")}
        className={`pointer-events-auto bg-brand-700 text-white rounded-2xl shadow-2xl px-5 py-3.5 flex items-center gap-3 w-full max-w-sm transition-all duration-200 active:scale-95 hover:bg-brand-800 ${bouncing ? "cart-bounce" : ""}`}
        style={{ boxShadow: "0 8px 32px rgba(26,61,43,0.45)" }}
      >
        {/* Badge */}
        <span className="bg-amber-500 text-white text-sm font-bold rounded-xl w-7 h-7 flex items-center justify-center shrink-0">
          {itemCount}
        </span>
        <span className="flex-1 font-semibold text-left text-sm">View Cart</span>
        <span className="font-bold text-sm">${subtotal.toFixed(2)}</span>
        <svg className="w-4 h-4 opacity-70 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
}
