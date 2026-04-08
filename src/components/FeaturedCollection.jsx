import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import './FeaturedCollection.css';

const FeaturedCollection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch products', err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="featured-collection section" id="collection">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Latest Drop</h2>
          <a href="#" className="view-all">View All Products</a>
        </div>
        
        {loading ? (
          <p>Loading collection...</p>
        ) : (
          <div className="grid grid-cols-4 products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedCollection;
