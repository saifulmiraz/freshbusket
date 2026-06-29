import React from "react";

export default function QuantitySelector({ quantity, onIncrease, onDecrease, size = "md" }) {
  const isSmall = size === "sm";
  const btnClass = isSmall
    ? "w-7 h-7 text-base"
    : "w-9 h-9 text-lg";
  const numClass = isSmall ? "w-7 text-sm" : "w-9 text-base";

  return (
    <div className="flex items-center gap-0.5 bg-gray-100 rounded-xl p-0.5">
      <button
        onClick={onDecrease}
        className={`${btnClass} flex items-center justify-center rounded-lg font-bold text-brand-700 hover:bg-white transition-colors active:scale-90`}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className={`${numClass} text-center font-semibold text-brand-700 tabular-nums`}>
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        className={`${btnClass} flex items-center justify-center rounded-lg font-bold text-brand-700 hover:bg-white transition-colors active:scale-90`}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
