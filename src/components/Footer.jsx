import React, { useState } from 'react';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setStatus('Subscribed successfully!');
        setEmail('');
      } else {
        setStatus(data.error || 'Subscription failed.');
      }
    } catch (err) {
      setStatus('Network error. Please try again.');
    }
    
    // Clear message after 3 seconds
    setTimeout(() => setStatus(''), 3000);
  };

  return (
    <footer className="footer">
      <div className="container grid grid-cols-4 footer-content">
        <div className="footer-brand">
          <h2>COCODRIP</h2>
          <p>The definitive premium streetwear collection. Elevate your everyday style.</p>
        </div>
        <div className="footer-links">
          <h3>Shop</h3>
          <a href="#">All Products</a>
          <a href="#">New Arrivals</a>
          <a href="#">Collections</a>
        </div>
        <div className="footer-links">
          <h3>Support</h3>
          <a href="#">FAQ</a>
          <a href="#">Shipping & Returns</a>
          <a href="#">Contact Us</a>
        </div>
        <div className="footer-newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
          <form className="newsletter-input" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn-primary"><span>Join</span></button>
          </form>
          {status && <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--accent)' }}>{status}</p>}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} COCODRIP Streetwear. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
