// Footer section component. List mega menu links - assimilates HTML5
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="Product-links">
          <h3>Products</h3>
          <ul>
            <li><a href="/">Coffee</a></li>
            <li><a href="/">Tea</a></li>
            <li><a href="/">Milkshakes</a></li>
            <li><a href="/">Pastries</a></li>
          </ul>
        </div>

        <div className="Category-links">
          <h3>Categories</h3>
          <ul>
            <li><a href="/">New</a></li>
            <li><a href="/">Weekly Picks</a></li>
            <li><a href="/">Hot Picks</a></li>
            <li><a href="/">Best Sellers</a></li>
          </ul>
        </div>

        <div className="Company-links">
          <h3>Company</h3>
          <ul>
            <li><a href="/">About Us</a></li>
            <li><a href="/">Contact Us</a></li>
            <li><a href="/">Payment Options</a></li>
            <li><a href="/">Track Order</a></li>
            <li><a href="/">Support</a></li>
            <li><a href="/">Vouchers</a></li>
            <li><a href="/">Size Chart</a></li>
          </ul>
        </div>

        <div className='Social-links'>
          <h3>Follow Us</h3>
          <ul>
            <li><a href="/">Facebook</a></li>
            <li><a href="/">Twitter</a></li>
            <li><a href="/">Instagram</a></li>
            <li><a href="/">LinkedIn</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
