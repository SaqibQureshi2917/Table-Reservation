import React from 'react';
import { FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-logo">
          <h2>ZAIQA-E-TABLE</h2>
          <p>The best way to reserve your table online.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p><FaMapMarkerAlt style={{ color: '#e74c3c', marginRight: '8px' }} /> 123 Abdara Road, University Town, Peshawar</p>
          <p><FaPhoneAlt style={{ color: '#e74c3c', marginRight: '8px' }}/> +92 336 1268005</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 ZAIQA-E-TABLE. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;