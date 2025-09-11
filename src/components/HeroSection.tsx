//Responsive Hero Section Component - Assimilates HTML5
import React from 'react';
//import './HeroSection.css'; // local CSS file for styling
const HeroSection: React.FC = () => {
  return (
    <section className="hero">

      <div className="hero-content">
        <h1>Freshly Roasted</h1>
        <p>Coffee</p>
        <button aria-label='Order freshly roasted coffee'>Order Now</button>
      </div>

      <div className="hero-image">
        <img src="assets/hero-coffee.png" alt="Freshly Roasted Coffee" />
      </div>

    </section>
  );
};

export default HeroSection;
