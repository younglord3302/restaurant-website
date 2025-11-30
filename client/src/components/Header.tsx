import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            Bella Vista
          </Link>
          <ul className="nav-menu">
            <li><Link to="/" className="nav-link">Home</Link></li>
            <li><Link to="/menu" className="nav-link">Menu</Link></li>
            <li><Link to="/about" className="nav-link">About</Link></li>
            <li><Link to="/contact" className="nav-link">Contact</Link></li>
            <li><Link to="/reservation" className="nav-link nav-cta">Reserve Table</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
