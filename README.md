# Paradise Nursery

## Project Overview

**Paradise Nursery** is a React-based e-commerce shopping application for houseplants. It allows users to browse a curated collection of houseplants, add them to a shopping cart, and manage their cart before checkout.

## Features

- 🌿 **Landing Page** – Welcoming page with company background and a "Get Started" button
- 🪴 **Product Listing Page** – Browse 18 unique houseplants organized into 3 categories
- 🛒 **Shopping Cart Page** – Full cart management with quantity controls and cost summaries
- 🔄 **Redux State Management** – Global cart state using Redux Toolkit

## Tech Stack

- React 18
- Redux Toolkit
- React-Redux
- CSS3

## Project Structure

```
paradise-nursery/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx          # Main app with routing and landing page
│   ├── App.css          # Global styles including background image
│   ├── AboutUs.jsx      # Company about us section
│   ├── ProductList.jsx  # Product listing with categories and Add to Cart
│   ├── CartItem.jsx     # Shopping cart page
│   ├── CartSlice.jsx    # Redux slice for cart state
│   ├── store.js         # Redux store configuration
│   └── index.js         # App entry point
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

```bash
git clone https://github.com/your-username/paradise-nursery.git
cd paradise-nursery
npm install
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

## Deployment

This project is deployed via **GitHub Pages**.

Live URL: `https://your-username.github.io/paradise-nursery`

## License

MIT
