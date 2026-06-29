import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { storeLocations, deliveryWindows } from "../data/products";

function getLabelForDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T12:00:00");
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (d.getTime() === today.getTime()) return "Today";
  if (d.getTime() === tomorrow.getTime()) return "Tomorrow";
  return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
}

export default function OrderConfirmationPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!state) {
      navigate("/");
      return;
    }
    setTimeout(() => setVisible(true), 50);
  }, [state, navigate]);

  if (!state) return null;

  const { contact, fulfillment, itemCount, total } = state;
  const orderNumber = `FB-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const isPickup = fulfillment?.mode === "pickup";

  const store = storeLocations.find((s) => s.id === fulfillment?.storeId);
  const window_ = deliveryWindows.find((w) => w.id === fulfillment?.deliveryWindowId);

  const dateLabel = isPickup
    ? getLabelForDate(fulfillment?.pickupDate)
    : getLabelForDate(fulfillment?.deliveryDate);

  return (
    <div
      className={`max-w-2xl mx-auto px-4 py-10 transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      {/* Checkmark */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h1 className="font-bold text-2xl text-brand-700 mb-1">Order Confirmed!</h1>
        <p className="text-gray-500 text-sm">
          Thanks, {contact?.name?.split(" ")[0] || "friend"}! Your order is on its way.
        </p>
        <p className="text-xs text-gray-400 mt-1">Order #{orderNumber}</p>
      </div>

      {/* Summary card */}
      <div className="card p-5 space-y-4 mb-6">
        {/* Fulfillment detail */}
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isPickup ? "bg-brand-50" : "bg-blue-50"}`}>
            {isPickup ? (
              <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016 2.993 2.993 0 002.25-1.016 3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 2.189a3 3 0 01-.621 4.72M6.75 18h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .414.336.75.75.75z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
            )}
          </div>
          <div>
            <p className="font-semibold text-brand-700 text-sm">{isPickup ? "Store Pickup" : "Home Delivery"}</p>
            {isPickup && store && (
              <>
                <p className="text-sm text-gray-600">{store.name}</p>
                <p className="text-xs text-gray-400">{store.address}, {store.city}</p>
              </>
            )}
            {!isPickup && fulfillment?.address && (
              <>
                <p className="text-sm text-gray-600">
                  {fulfillment.address}{fulfillment.apartment ? `, ${fulfillment.apartment}` : ""}
                </p>
                <p className="text-xs text-gray-400">{fulfillment.city}, {fulfillment.zip}</p>
              </>
            )}
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Date & time */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-brand-700 text-sm">{dateLabel}</p>
            {isPickup && fulfillment?.pickupSlotId && (
              <p className="text-xs text-gray-400">
                {fulfillment.pickupSlotId.split("-").slice(3).join(":").replace(":", ":00") || ""}
              </p>
            )}
            {!isPickup && window_ && (
              <p className="text-xs text-gray-400">{window_.label}</p>
            )}
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Total */}
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500">{itemCount} {itemCount === 1 ? "item" : "items"}</p>
            <p className="text-xs text-gray-400">Confirmation sent to {contact?.email}</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-lg text-brand-700">${total?.toFixed(2)}</p>
            <p className="text-xs text-gray-400">Total charged</p>
          </div>
        </div>
      </div>

      {/* What's next */}
      <div className="card p-4 mb-6">
        <h3 className="font-semibold text-brand-700 mb-3">What's Next</h3>
        <div className="space-y-3">
          {[
            { icon: "📧", text: `Confirmation email sent to ${contact?.email}` },
            { icon: "🧾", text: "We're preparing your fresh items now" },
            { icon: isPickup ? "🏪" : "🚚", text: isPickup ? "Come pick up at the selected time" : "Your order will be delivered in the selected window" },
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-xl shrink-0">{step.icon}</span>
              <p className="text-sm text-gray-600">{step.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <Link to="/" className="btn-brand block text-center w-full">
        Continue Shopping
      </Link>
    </div>
  );
}
