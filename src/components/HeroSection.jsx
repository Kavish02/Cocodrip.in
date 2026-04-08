import React from 'react';
import './HeroSection.css';

// Using dynamically imported or placed image from assets
const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <img 
          src="/assets/hero_streetwear_1775641248181.png" 
          alt="Streetwear Model" 
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-text animate-fade-in">
          <h1 className="title-large">
            Defy<br/>
            <span className="text-outline">Gravity.</span>
          </h1>
          <p className="hero-subtitle delay-100">
            The new vanguard of premium streetwear. Uncompromising quality meets futuristic aesthetics.
          </p>
          <div className="hero-actions delay-200">
            <button className="btn-primary"><span>Shop Collection</span></button>
            <button className="btn-secondary">Explore</button>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator delay-300">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll</span>
      </div>
    </section>
  );
};

export default HeroSection;
