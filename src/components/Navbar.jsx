import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { itemCount } = useCart();

  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-40 bg-brand-700 text-white shadow-lg">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Left: back button or logo */}
        {!isHome ? (
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-white/80 hover:text-white transition-colors -ml-1 py-2 pr-2"
            aria-label="Go back"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            <span className="text-sm font-medium">Back</span>
          </button>
        ) : (
          <div className="w-10" />
        )}

        {/* Center: logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl" role="img" aria-label="basket">🧺</span>
          <span className="font-bold text-lg tracking-tight group-hover:text-white/90 transition-colors">
            FreshBasket
          </span>
        </Link>

        {/* Right: cart icon */}
        <Link
          to="/cart"
          className="relative flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-colors"
          aria-label={`Cart, ${itemCount} items`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.836l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 leading-none">
              {itemCount > 99 ? "99+" : itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
