import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [complete, setComplete] = useState(false);

  const handleCheckout = (e) => {
    e.preventDefault();
    clearCart();
    setComplete(true);
    setTimeout(() => {
      navigate('/');
    }, 4000);
  };

  if (complete) {
    return (
      <div className="container checkout-page success-view">
        <h1 className="title-large" style={{ fontSize: '4rem', color: 'var(--accent)' }}>Order Confirmed!</h1>
        <p>Your premium COCODRIP drop is securely locked in. Keep an eye out for a confirmation email.</p>
        <p className="redirect-note">Redirecting to home...</p>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container checkout-page empty-checkout">
        <h2>Your cart is empty</h2>
        <button className="btn-primary" onClick={() => navigate('/shop')}><span>Back to Shop</span></button>
      </div>
    );
  }

  return (
    <div className="container checkout-page">
      <h1 className="section-title">Secure Checkout</h1>
      
      <div className="grid grid-cols-2 checkout-layout">
        <div className="checkout-form-container">
          <h3>Shipping Information</h3>
          <form className="checkout-form" onSubmit={handleCheckout}>
            <div className="form-group grid grid-cols-2">
              <input type="text" placeholder="First Name" required />
              <input type="text" placeholder="Last Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Email Address" required />
            </div>
            <div className="form-group">
              <input type="text" placeholder="Address" required />
            </div>
            <div className="form-group grid grid-cols-2">
              <input type="text" placeholder="City" required />
              <input type="text" placeholder="Postal / Zip Code" required />
            </div>

            <h3 style={{ marginTop: '2rem' }}>Payment (Mock)</h3>
            <div className="form-group">
              <input type="text" placeholder="Card Number (Any)" required />
            </div>
            <div className="form-group grid grid-cols-2">
              <input type="text" placeholder="MM/YY" required />
              <input type="text" placeholder="CVC" required />
            </div>

            <button type="submit" className="btn-primary checkout-submit">
              <span>Complete Order (${(cartTotal + 15).toFixed(2)})</span>
            </button>
          </form>
        </div>

        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.id} className="summary-item">
                <div className="summary-item-info">
                  <span className="qty">{item.quantity}x</span>
                  <span>{item.name}</span>
                </div>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className="summary-totals">
            <div className="total-line">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="total-line">
              <span>Shipping</span>
              <span>$15.00</span>
            </div>
            <div className="total-line total-final">
              <span>Total</span>
              <span>${(cartTotal + 15).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
