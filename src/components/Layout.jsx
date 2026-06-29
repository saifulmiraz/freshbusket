import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import CartButton from "./CartButton";

export default function Layout() {
  const { pathname } = useLocation();
  const hideCartButton = ["/cart", "/checkout", "/order-confirmation"].includes(pathname);

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />
      <main className="flex-1 pb-24">
        <Outlet />
      </main>
      {!hideCartButton && <CartButton />}
    </div>
  );
}
