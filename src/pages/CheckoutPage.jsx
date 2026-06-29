import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import FulfillmentToggle from "../components/FulfillmentToggle";
import { storeLocations, getPickupSlots, deliveryWindows } from "../data/products";

function getLabelForDate(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  if (offset === 0) return "Today";
  if (offset === 1) return "Tomorrow";
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function getISODate(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split("T")[0];
}

const DATE_OFFSETS = [0, 1, 2, 3, 4];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { fulfillment, updateFulfillment, cart, subtotal, deliveryFee, tax, total, clearCart } = useCart();

  // Contact info (local state — not persisted)
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isPickup = fulfillment.mode === "pickup";

  const dateOptions = DATE_OFFSETS.map((offset) => ({
    iso: getISODate(offset),
    label: getLabelForDate(offset),
  }));

  const pickupSlots = useMemo(() => {
    return fulfillment.pickupDate ? getPickupSlots(fulfillment.pickupDate) : [];
  }, [fulfillment.pickupDate]);

  function validate() {
    const e = {};
    if (!contact.name.trim()) e.name = "Name is required";
    if (!contact.email.trim() || !contact.email.includes("@")) e.email = "Valid email required";
    if (!contact.phone.trim()) e.phone = "Phone number required";

    if (isPickup) {
      if (!fulfillment.storeId) e.store = "Select a store";
      if (!fulfillment.pickupDate) e.pickupDate = "Select a date";
      if (!fulfillment.pickupSlotId) e.pickupSlot = "Select a time";
    } else {
      if (!fulfillment.address.trim()) e.address = "Address is required";
      if (!fulfillment.city.trim()) e.city = "City is required";
      if (!fulfillment.zip.trim()) e.zip = "ZIP code is required";
      if (!fulfillment.deliveryDate) e.deliveryDate = "Select a date";
      if (!fulfillment.deliveryWindowId) e.deliveryWindow = "Select a delivery window";
    }

    return e;
  }

  function handleSubmit() {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      clearCart();
      navigate("/order-confirmation", {
        state: {
          contact,
          fulfillment,
          itemCount: cart.reduce((s, i) => s + i.quantity, 0),
          total,
        },
      });
    }, 900);
  }

  if (cart.length === 0) {
    navigate("/");
    return null;
  }

  return (
    <div className="page-enter max-w-2xl mx-auto">
      <div className="px-4 pt-5 pb-3">
        <h1 className="font-bold text-xl text-brand-700">Checkout</h1>
      </div>

      <div className="px-4 space-y-4 pb-8">
        {/* Fulfillment toggle */}
        <section className="card p-4">
          <h2 className="font-semibold text-brand-700 mb-3">Fulfillment Method</h2>
          <FulfillmentToggle />
        </section>

        {/* Pickup form */}
        {isPickup && (
          <section className="card p-4 space-y-4">
            <h2 className="font-semibold text-brand-700">Pickup Details</h2>

            {/* Store selection */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">Select Store</label>
              <div className="space-y-2">
                {storeLocations.map((store) => (
                  <label
                    key={store.id}
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      fulfillment.storeId === store.id
                        ? "border-brand-500 bg-brand-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="store"
                      value={store.id}
                      checked={fulfillment.storeId === store.id}
                      onChange={() => updateFulfillment({ storeId: store.id })}
                      className="mt-0.5 accent-brand-700"
                    />
                    <div>
                      <p className="font-semibold text-sm text-brand-700">{store.name}</p>
                      <p className="text-xs text-gray-500">{store.address}, {store.city}</p>
                      <p className="text-xs text-gray-400">Open {store.hours}</p>
                    </div>
                  </label>
                ))}
              </div>
              {errors.store && <p className="text-red-500 text-xs mt-1">{errors.store}</p>}
            </div>

            {/* Date */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">Pickup Date</label>
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {dateOptions.map((d) => (
                  <button
                    key={d.iso}
                    onClick={() => updateFulfillment({ pickupDate: d.iso, pickupSlotId: null })}
                    className={`shrink-0 px-3 py-2 rounded-xl text-sm font-medium border transition-colors ${
                      fulfillment.pickupDate === d.iso
                        ? "bg-brand-700 text-white border-brand-700"
                        : "bg-white border-gray-200 text-gray-700 hover:border-brand-400"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
              {errors.pickupDate && <p className="text-red-500 text-xs mt-1">{errors.pickupDate}</p>}
            </div>

            {/* Time slot */}
            {fulfillment.pickupDate && (
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Pickup Time</label>
                <select
                  value={fulfillment.pickupSlotId ?? ""}
                  onChange={(e) => updateFulfillment({ pickupSlotId: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-brand-500 bg-white"
                >
                  <option value="">— Select a time slot —</option>
                  {pickupSlots.map((slot) => (
                    <option key={slot.id} value={slot.id}>{slot.label}</option>
                  ))}
                </select>
                {errors.pickupSlot && <p className="text-red-500 text-xs mt-1">{errors.pickupSlot}</p>}
              </div>
            )}
          </section>
        )}

        {/* Delivery form */}
        {!isPickup && (
          <section className="card p-4 space-y-4">
            <h2 className="font-semibold text-brand-700">Delivery Details</h2>

            {/* Address */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Street Address</label>
              <input
                type="text"
                placeholder="123 Main Street"
                value={fulfillment.address}
                onChange={(e) => updateFulfillment({ address: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Apt / Suite (optional)</label>
              <input
                type="text"
                placeholder="Apt 4B"
                value={fulfillment.apartment}
                onChange={(e) => updateFulfillment({ apartment: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">City</label>
                <input
                  type="text"
                  placeholder="San Francisco"
                  value={fulfillment.city}
                  onChange={(e) => updateFulfillment({ city: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-brand-500"
                />
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">ZIP Code</label>
                <input
                  type="text"
                  placeholder="94102"
                  maxLength={10}
                  value={fulfillment.zip}
                  onChange={(e) => updateFulfillment({ zip: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-brand-500"
                />
                {errors.zip && <p className="text-red-500 text-xs mt-1">{errors.zip}</p>}
              </div>
            </div>

            {/* Delivery date */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">Delivery Date</label>
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {dateOptions.map((d) => (
                  <button
                    key={d.iso}
                    onClick={() => updateFulfillment({ deliveryDate: d.iso, deliveryWindowId: null })}
                    className={`shrink-0 px-3 py-2 rounded-xl text-sm font-medium border transition-colors ${
                      fulfillment.deliveryDate === d.iso
                        ? "bg-brand-700 text-white border-brand-700"
                        : "bg-white border-gray-200 text-gray-700 hover:border-brand-400"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
              {errors.deliveryDate && <p className="text-red-500 text-xs mt-1">{errors.deliveryDate}</p>}
            </div>

            {/* Delivery window */}
            {fulfillment.deliveryDate && (
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Delivery Window</label>
                <div className="space-y-2">
                  {deliveryWindows.map((w) => (
                    <label
                      key={w.id}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                        fulfillment.deliveryWindowId === w.id
                          ? "border-brand-500 bg-brand-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="window"
                        value={w.id}
                        checked={fulfillment.deliveryWindowId === w.id}
                        onChange={() => updateFulfillment({ deliveryWindowId: w.id })}
                        className="accent-brand-700"
                      />
                      <span className="text-sm text-gray-700">{w.label}</span>
                    </label>
                  ))}
                </div>
                {errors.deliveryWindow && <p className="text-red-500 text-xs mt-1">{errors.deliveryWindow}</p>}
              </div>
            )}
          </section>
        )}

        {/* Contact info */}
        <section className="card p-4 space-y-4">
          <h2 className="font-semibold text-brand-700">Contact Information</h2>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Full Name</label>
            <input
              type="text"
              placeholder="Jane Smith"
              value={contact.name}
              onChange={(e) => setContact({ ...contact, name: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-brand-500"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Email</label>
            <input
              type="email"
              placeholder="jane@example.com"
              value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-brand-500"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Phone</label>
            <input
              type="tel"
              placeholder="(415) 555-0100"
              value={contact.phone}
              onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-brand-500"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
        </section>

        {/* Order summary */}
        <section className="card p-4">
          <h2 className="font-semibold text-brand-700 mb-3">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">{isPickup ? "Pickup" : "Delivery"} fee</span>
              <span className={deliveryFee === 0 ? "text-green-600 font-medium" : ""}>
                {deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <hr className="border-gray-100" />
            <div className="flex justify-between font-bold text-brand-700 text-base">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </section>

        {/* Place order */}
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? "Placing Order…" : `Place Order — $${total.toFixed(2)}`}
        </button>

        <p className="text-center text-xs text-gray-400 pb-2">
          This is a demo. No real payment or delivery will occur.
        </p>
      </div>
    </div>
  );
}
