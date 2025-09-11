//Menu section component - displays a list of menu items with images and descriptions. Assimilates HTML5
// Can use mapping over an array of menu items for scalability and maintainability.

import React from 'react';

const MenuSection: React.FC = () => {
  return (
    <section className="menu-section">
      <h2>Top Milkshakes</h2>
        <p>Indulge in our creamy and delicious milkshakes. Our selection of the week includes:</p>
      <div className="menu-items">
        <div className="menu-item">
          <img src="/assets/shake1.svg" alt="Milkshake Item 1" />
          <h3>Mocha Shake</h3>
          <p>R 20.00</p>
          <button>Buy Now</button>
        </div>
        <div className="menu-item">
          <img src="/assets/shake2.svg" alt="Milkshake Item 2" />
          <h3>Lavender Shake</h3>
          <p>R 20.00</p>
          <button>Buy now</button>
        </div>
        <div className="menu-item">
          <img src="/assets/shake3.svg" alt="Milkshake Item 3" />
          <h3>Caramel Shake</h3>
          <p>R 20.00</p>
          <button>Buy Now</button>
        </div>
        <div className="menu-item">
          <img src="/assets/shake4.svg" alt="Milkshake Item 4" />
          <h3>Strawberry Shake</h3>
          <p>R 20.00</p>
          <button>Buy Now</button>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;