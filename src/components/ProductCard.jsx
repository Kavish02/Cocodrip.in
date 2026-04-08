import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <div className="product-image-container">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} className="product-image" />
        </Link>
        <div className="product-overlay">
          <button className="btn-primary add-to-cart" onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}>
            <span>Quick Add</span>
          </button>
        </div>
      </div>
      <div className="product-info">
        <div>
          <h3 className="product-name">{product.name}</h3>
          <p className="product-category">{product.category}</p>
        </div>
        <p className="product-price">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
