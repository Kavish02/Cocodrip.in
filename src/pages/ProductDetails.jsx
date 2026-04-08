import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft } from 'lucide-react';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="container" style={{ paddingTop: '150px' }}>Loading...</div>;
  if (!product) return <div className="container" style={{ paddingTop: '150px' }}>Product not found</div>;

  return (
    <div className="container product-details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back
      </button>

      <div className="grid grid-cols-2 details-layout">
        <div className="details-image-container">
          <img src={product.image} alt={product.name} />
        </div>
        
        <div className="details-info">
          <p className="details-category">{product.category}</p>
          <h1 className="details-title">{product.name}</h1>
          <p className="details-price">${product.price.toFixed(2)}</p>
          
          <div className="details-description">
            <p>Premium streetwear crafted with meticulous attention to detail. This piece is designed for maximum comfort and an uncompromising futuristic aesthetic.</p>
          </div>
          
          <button className="btn-primary add-to-cart-large" onClick={() => addToCart(product)}>
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
