# 🛒 FreshBasket — Grocery Store App

A full-featured mobile-first grocery store web app built with React + Tailwind CSS.

## Features

- 🥦 **60+ products** across 8 categories
- 🚗 **Pickup or Delivery** toggle with time slot selection
- 🛒 **Persistent cart** (localStorage)
- 📱 **Mobile-first** responsive design
- ✅ Full checkout flow with order confirmation

## Pages

| Page | Route |
|------|-------|
| Homepage | `/` |
| Category Listing | `/category/:slug` |
| Product Detail | `/product/:id` |
| Cart | `/cart` |
| Checkout | `/checkout` |
| Order Confirmation | `/order-confirmation` |

## Categories

1. 🍎 Fresh Fruit (10 products)
2. 🥦 Vegetables (10 products)
3. 📦 Bulk Boxes (5 products)
4. 🌿 Herbs & Spices (8 products)
5. 🥫 Pantry & Grocery (8 products)
6. 🥚 Dairy & Eggs (7 products)
7. 🥐 Bakery (6 products)
8. 🧃 Drinks (6 products)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
```

## Tech Stack

- **React 18** — UI framework
- **React Router v6** — Client-side routing
- **Tailwind CSS v3** — Utility-first styling
- **localStorage** — Cart persistence

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Layout.jsx
│   ├── Navbar.jsx
│   ├── CartButton.jsx
│   ├── ProductCard.jsx
│   ├── CategoryCard.jsx
│   ├── QuantitySelector.jsx
│   └── FulfillmentToggle.jsx
├── context/
│   └── CartContext.jsx   # Global cart + fulfillment state
├── data/
│   └── products.js       # All mock product data
├── hooks/
│   └── useLocalStorage.js
└── pages/
    ├── HomePage.jsx
    ├── CategoryPage.jsx
    ├── ProductDetailPage.jsx
    ├── CartPage.jsx
    ├── CheckoutPage.jsx
    └── OrderConfirmationPage.jsx
```
