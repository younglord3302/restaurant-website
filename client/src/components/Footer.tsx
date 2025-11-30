import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Bella Vista Restaurant</h3>
            <p>Authentic Italian cuisine with modern American twists</p>
            <div className="social-links">
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">Instagram</a>
              <a href="#" className="social-link">Twitter</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/reservation">Reservations</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>123 Main Street<br />Downtown, City 12345</p>
            <p>Phone: (555) 123-4567</p>
            <p>Email: info@bellavista.com</p>
          </div>

          <div className="footer-section">
            <h4>Hours</h4>
            <p>Mon-Thu: 5:00 PM - 10:00 PM</p>
            <p>Fri-Sat: 5:00 PM - 11:00 PM</p>
            <p>Sunday: 4:00 PM - 9:00 PM</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Bella Vista Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
