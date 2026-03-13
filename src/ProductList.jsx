import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';

/* ─────────────────────────────────────────
   Plant catalogue — 6 plants × 3 categories
   = 18 unique houseplants total
───────────────────────────────────────── */
const plantData = [
  // ── Tropical Plants ──────────────────
  {
    id: 1,
    category: 'Tropical Plants',
    name: 'Monstera Deliciosa',
    price: 29.99,
    emoji: '🌿',
    description: 'Iconic split leaves, air-purifying',
    bg: '#2d6a4f',
  },
  {
    id: 2,
    category: 'Tropical Plants',
    name: 'Bird of Paradise',
    price: 54.99,
    emoji: '🌺',
    description: 'Dramatic banana-like foliage',
    bg: '#40916c',
  },
  {
    id: 3,
    category: 'Tropical Plants',
    name: 'Fiddle Leaf Fig',
    price: 44.99,
    emoji: '🍃',
    description: 'Large architectural leaves',
    bg: '#1b4332',
  },
  {
    id: 4,
    category: 'Tropical Plants',
    name: 'Philodendron Gloriosum',
    price: 38.99,
    emoji: '💚',
    description: 'Velvety heart-shaped leaves',
    bg: '#52b788',
  },
  {
    id: 5,
    category: 'Tropical Plants',
    name: 'Calathea Orbifolia',
    price: 24.99,
    emoji: '🌱',
    description: 'Striped oval leaves, pet-friendly',
    bg: '#74c69d',
  },
  {
    id: 6,
    category: 'Tropical Plants',
    name: 'Pothos Golden',
    price: 12.99,
    emoji: '🍀',
    description: 'Trailing vines, nearly unkillable',
    bg: '#95d5b2',
  },

  // ── Succulents & Cacti ───────────────
  {
    id: 7,
    category: 'Succulents & Cacti',
    name: 'Echeveria Elegans',
    price: 9.99,
    emoji: '🌵',
    description: 'Rosette succulent, drought-tolerant',
    bg: '#95d5b2',
  },
  {
    id: 8,
    category: 'Succulents & Cacti',
    name: 'Golden Barrel Cactus',
    price: 19.99,
    emoji: '🌵',
    description: 'Classic barrel form, low maintenance',
    bg: '#74c69d',
  },
  {
    id: 9,
    category: 'Succulents & Cacti',
    name: 'Jade Plant',
    price: 14.99,
    emoji: '🪴',
    description: 'Lucky plant, very long-lived',
    bg: '#52b788',
  },
  {
    id: 10,
    category: 'Succulents & Cacti',
    name: 'Aloe Vera',
    price: 11.99,
    emoji: '🌿',
    description: 'Healing gel, sun-loving succulent',
    bg: '#40916c',
  },
  {
    id: 11,
    category: 'Succulents & Cacti',
    name: 'Haworthia Fasciata',
    price: 8.99,
    emoji: '🌵',
    description: 'Zebra-striped, great for desks',
    bg: '#2d6a4f',
  },
  {
    id: 12,
    category: 'Succulents & Cacti',
    name: 'Sedum Rubrotinctum',
    price: 10.99,
    emoji: '🍇',
    description: 'Jelly bean plant, colorful tips',
    bg: '#b7e4c7',
  },

  // ── Air-Purifying Plants ─────────────
  {
    id: 13,
    category: 'Air-Purifying Plants',
    name: 'Peace Lily',
    price: 22.99,
    emoji: '🤍',
    description: 'White blooms, cleans indoor air',
    bg: '#b7e4c7',
  },
  {
    id: 14,
    category: 'Air-Purifying Plants',
    name: 'Snake Plant',
    price: 17.99,
    emoji: '🌱',
    description: 'Upright leaves, nearly indestructible',
    bg: '#d8f3dc',
  },
  {
    id: 15,
    category: 'Air-Purifying Plants',
    name: 'Spider Plant',
    price: 12.99,
    emoji: '🌿',
    description: 'Cascading leaves, easy care',
    bg: '#95d5b2',
  },
  {
    id: 16,
    category: 'Air-Purifying Plants',
    name: 'Rubber Plant',
    price: 32.99,
    emoji: '🍃',
    description: 'Bold burgundy leaves, air-cleaning',
    bg: '#74c69d',
  },
  {
    id: 17,
    category: 'Air-Purifying Plants',
    name: "Dracaena Marginata",
    price: 27.99,
    emoji: '🌴',
    description: 'Tall, spiky red-edged leaves',
    bg: '#52b788',
  },
  {
    id: 18,
    category: 'Air-Purifying Plants',
    name: 'Boston Fern',
    price: 15.99,
    emoji: '🌿',
    description: 'Lush fronds, humidity-loving',
    bg: '#40916c',
  },
];

const CATEGORIES = [...new Set(plantData.map((p) => p.category))];

/* ─────────────────────────────────────────
   ProductList Component
───────────────────────────────────────── */
function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  // IDs of plants already added to cart
  const addedIds = new Set(cartItems.map((item) => item.id));

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-page">
      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="navbar-brand" onClick={() => onNavigate('landing')} style={{ cursor: 'pointer' }}>
          <span className="navbar-brand-icon">🌿</span>
          <span className="navbar-brand-name">Paradise Nursery</span>
        </div>

        <div className="navbar-links">
          {/* Home link */}
          <button className="nav-link" onClick={() => onNavigate('landing')}>
            Home
          </button>
          {/* Plants link */}
          <button className="nav-link" onClick={() => onNavigate('products')}>
            Plants
          </button>
          {/* Cart icon with total count */}
          <button
            className="cart-icon-btn"
            onClick={() => onNavigate('cart')}
            aria-label={`Shopping cart with ${totalQuantity} items`}
          >
            🛒
            <span className={`cart-count-badge ${totalQuantity > 0 ? 'active' : ''}`}>
              {totalQuantity}
            </span>
          </button>
        </div>
      </nav>

      {/* ── Hero Banner ── */}
      <div className="shop-hero">
        <h2>Our Plant Collection</h2>
        <p>
          Browse {plantData.length} unique houseplants across{' '}
          {CATEGORIES.length} categories
        </p>
      </div>

      {/* ── Plant Grid by Category ── */}
      <div className="shop-main">
        {CATEGORIES.map((category) => (
          <section key={category} className="category-section">
            <div className="category-header">
              <h3 className="category-title">{category}</h3>
              <div className="category-line" />
            </div>

            <div className="plant-grid">
              {plantData
                .filter((p) => p.category === category)
                .map((plant) => {
                  const alreadyAdded = addedIds.has(plant.id);
                  return (
                    <div key={plant.id} className="plant-card">
                      {/* Thumbnail */}
                      <div
                        className="plant-thumbnail"
                        style={{
                          background: `linear-gradient(135deg, ${plant.bg}33, ${plant.bg}66)`,
                        }}
                      >
                        {plant.emoji}
                        {alreadyAdded && (
                          <span className="in-cart-label">IN CART</span>
                        )}
                      </div>

                      {/* Details */}
                      <div className="plant-details">
                        {/* Plant Name */}
                        <div className="plant-name">{plant.name}</div>
                        {/* Description */}
                        <div className="plant-cost">{plant.description}</div>
                        <div className="plant-price-row">
                          {/* Price */}
                          <span className="plant-price">
                            ${plant.price.toFixed(2)}
                          </span>
                          {/* Add to Cart — disabled after first add */}
                          <button
                            className="btn-add-to-cart"
                            onClick={() => handleAddToCart(plant)}
                            disabled={alreadyAdded}
                          >
                            {alreadyAdded ? '✓ Added' : '+ Add to Cart'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
