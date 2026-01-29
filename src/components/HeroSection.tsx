//Responsive Hero Section Component - Assimilates HTML5
import React from 'react';
import styles from './HeroSection.module.css'; // local CSS file for styling
import heroImage from '../assets/Hero-section-image.svg';

const HeroSection: React.FC = () => {
  return (
    <section className={styles.hero} style={{ backgroundImage: `url(${heroImage})` }}>

      <div className={styles.heroContent}>
        <h1>Freshly Roasted</h1>
        <p>Coffee</p>
        <button aria-label='Order freshly roasted coffee'>Order Now</button>
      </div>

    </section>
  );
};

export default HeroSection;
