import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="footer">
        
        <div className="footer-container">
          <div className="footer-section">
          <h2>My Store</h2>
        </div>

        <div className="footer-section">
          <h3>Categories</h3>
          <ul>
            <li>Men's Clothing</li>
            <li>Women's Clothing</li>
            <li>Jewellery</li>
            <li>Electronics</li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Categories</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: mystore@gmail.com</p>
          <p>Phone: +91 9876543210</p>
          <p>India</p>
        </div>

        <div className="footer-bottom">
          <p>© 2026 MyStore. All Rights Reserved.</p>
        </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
