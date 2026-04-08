import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { itemCount, toggleDrawer } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass' : ''}`}>
      <div className="container nav-content">
        <div className="nav-brand">
          <Link to="/">COCODRIP</Link>
        </div>
        
        <div className="nav-links desktop-only">
          <Link to="/shop">New Arrivals</Link>
          <Link to="/shop">Collection</Link>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <button className="icon-btn"><Search size={20} /></button>
          <button className="icon-btn cart-btn" onClick={toggleDrawer}>
            <ShoppingBag size={20} />
            <span className="cart-count">{itemCount}</span>
          </button>
          <button 
            className="icon-btn mobile-only"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="mobile-menu glass">
          <a href="#new" onClick={() => setIsMenuOpen(false)}>New Arrivals</a>
          <a href="#collection" onClick={() => setIsMenuOpen(false)}>Collection</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
