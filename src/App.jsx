import React, { useState } from 'react';
import ProductList from './ProductList';
import CartItem from './CartItem';

function App() {
  // currentPage: 'landing' | 'products' | 'cart'
  const [currentPage, setCurrentPage] = useState('landing');

  const navigateTo = (page) => setCurrentPage(page);

  return (
    <div className="app">
      {currentPage === 'landing' && (
        <LandingPage onGetStarted={() => navigateTo('products')} />
      )}
      {currentPage === 'products' && (
        <ProductList onNavigate={navigateTo} />
      )}
      {currentPage === 'cart' && (
        <CartItem onNavigate={navigateTo} />
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   Landing Page
   - Background image applied via App.css
   - Displays the company name
   - Displays a "Get Started" button
───────────────────────────────────────── */
function LandingPage({ onGetStarted }) {
  return (
    <div className="landing-page">
      <div className="landing-card">
        {/* Logo / Icon */}
        <span className="landing-logo">🌿</span>

        {/* Company Name */}
        <h1 className="landing-title">Paradise Nursery</h1>
        <div className="landing-divider" />

        {/* Company About / Description */}
        <p className="landing-description">
          Welcome to{' '}
          <strong style={{ color: '#a5d6a7' }}>Paradise Nursery</strong> —
          where every home becomes a sanctuary. We curate the finest
          houseplants from tropical rainforests, Mediterranean gardens, and
          exotic locales around the world. Whether you're a seasoned plant
          parent or just beginning your green journey, our collection has
          something to delight every soul. Breathe life into your living
          spaces with nature's most beautiful companions.
        </p>

        {/* Get Started Button */}
        <button className="btn-get-started" onClick={onGetStarted}>
          Get Started
        </button>
      </div>

      <p className="landing-footer-text">Cultivating Joy Since 2010</p>
    </div>
  );
}

export default App;
