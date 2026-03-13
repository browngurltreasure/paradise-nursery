import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, increaseQuantity, decreaseQuantity } from './CartSlice';

/* ─────────────────────────────────────────
   CartItem Component — Shopping Cart Page
   Displays all items, totals, qty controls,
   delete, checkout, and continue shopping.
───────────────────────────────────────── */
function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  // Total cost of all items in cart
  const totalAmount = cartItems
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  const handleIncrease = (id) => dispatch(increaseQuantity(id));
  const handleDecrease = (id) => dispatch(decreaseQuantity(id));
  const handleDelete = (id) => dispatch(removeItem(id));

  const handleCheckout = () => {
    alert('🌿 Coming Soon!\nCheckout functionality will be available shortly. Thank you for shopping at Paradise Nursery!');
  };

  return (
    <div className="cart-page">
      {/* ── Navbar ── */}
      <nav className="navbar">
        <div
          className="navbar-brand"
          onClick={() => onNavigate('landing')}
          style={{ cursor: 'pointer' }}
        >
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

      <div className="cart-main">
        <h2 className="cart-page-title">Your Shopping Cart</h2>

        {/* ── Summary Bar ── */}
        <div className="cart-summary-bar">
          <div className="summary-stats">
            {/* Total number of plants in cart */}
            <div className="stat-block">
              <div className="stat-label">Total Plants</div>
              <div className="stat-value">{totalQuantity}</div>
            </div>
            {/* Total cost of all items */}
            <div className="stat-block">
              <div className="stat-label">Total Cost</div>
              <div className="stat-value">${totalAmount}</div>
            </div>
          </div>

          <div className="summary-actions">
            {/* Continue Shopping button — links back to product listing */}
            <button
              className="btn-continue-shopping"
              onClick={() => onNavigate('products')}
            >
              ← Continue Shopping
            </button>

            {/* Checkout button */}
            <button
              className="btn-checkout"
              onClick={handleCheckout}
              disabled={cartItems.length === 0}
            >
              Checkout 🌿
            </button>
          </div>
        </div>

        {/* ── Empty Cart State ── */}
        {cartItems.length === 0 && (
          <div className="empty-cart">
            <span className="empty-cart-emoji">🌱</span>
            <h3>Your cart is empty</h3>
            <p>Browse our collection and add some plants!</p>
            <button
              className="btn-start-shopping"
              onClick={() => onNavigate('products')}
            >
              Browse Plants
            </button>
          </div>
        )}

        {/* ── Cart Items List ── */}
        {cartItems.length > 0 && (
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item-card">
                {/* Thumbnail */}
                <div
                  className="cart-item-thumb"
                  style={{
                    background: `linear-gradient(135deg, ${item.bg}33, ${item.bg}55)`,
                  }}
                >
                  {item.emoji}
                </div>

                {/* Name & Unit Price */}
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-unit">
                    Unit price: <strong>${item.price.toFixed(2)}</strong>
                  </div>
                </div>

                {/* Quantity Controls — increase / decrease */}
                <div className="qty-controls">
                  <button
                    className="qty-btn"
                    onClick={() => handleDecrease(item.id)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="qty-number">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => handleIncrease(item.id)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Total cost for this item */}
                <div className="cart-item-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                {/* Delete button */}
                <button
                  className="btn-delete-item"
                  onClick={() => handleDelete(item.id)}
                  aria-label={`Remove ${item.name} from cart`}
                  title="Remove item"
                >
                  🗑
                </button>
              </div>
            ))}

            {/* ── Order Total ── */}
            <div className="order-total-row">
              <span className="order-total-label">Order Total:</span>
              <span className="order-total-value">${totalAmount}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartItem;
