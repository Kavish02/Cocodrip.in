import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartDrawer.css';

const CartDrawer = () => {
  const { isDrawerOpen, closeDrawer, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    closeDrawer();
    navigate('/checkout');
  };

  return (
    <div className={`drawer-overlay ${isDrawerOpen ? 'open' : ''}`} onClick={closeDrawer}>
      <div className={`cart-drawer glass ${isDrawerOpen ? 'open' : ''}`} onClick={e => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Your Cart</h2>
          <button className="icon-btn" onClick={closeDrawer}><X size={24} /></button>
        </div>

        <div className="drawer-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
              <p>Your cart is empty.</p>
              <button className="btn-secondary" onClick={closeDrawer} style={{ marginTop: '1rem' }}>Continue Shopping</button>
            </div>
          ) : (
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                    
                    <div className="cart-item-actions">
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(item.id, -1)}><Minus size={16} /></button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}><Plus size={16} /></button>
                      </div>
                      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span className="cart-total-price">${cartTotal.toFixed(2)}</span>
            </div>
            <p className="taxes-note">Taxes and shipping calculated at checkout</p>
            <button className="btn-primary" onClick={handleCheckout} style={{ width: '100%' }}>
              <span>Checkout</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
