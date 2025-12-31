import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-text">Kavindu</span>
          <span className="logo-dot">.</span>
          <span className="logo-role">dev</span>
        </Link>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/')}`} onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link to="/about" className={`nav-link ${isActive('/about')}`} onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link to="/experience" className={`nav-link ${isActive('/experience')}`} onClick={() => setIsOpen(false)}>
            Experience
          </Link>
          <Link to="/projects" className={`nav-link ${isActive('/projects')}`} onClick={() => setIsOpen(false)}>
            Projects
          </Link>
          <Link to="/skills" className={`nav-link ${isActive('/skills')}`} onClick={() => setIsOpen(false)}>
            Skills
          </Link>
          <Link to="/contact" className={`nav-link ${isActive('/contact')}`} onClick={() => setIsOpen(false)}>
            Contact
          </Link>
          <a href="/resume.pdf" download className="nav-link resume-btn">
            Resume ↓
          </a>
        </div>

        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span className={isOpen ? 'bar active' : 'bar'}></span>
          <span className={isOpen ? 'bar active' : 'bar'}></span>
          <span className={isOpen ? 'bar active' : 'bar'}></span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;