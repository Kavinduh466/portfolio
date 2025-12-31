import React from 'react';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-brand">Kavindu Herath</h3>
          <p className="footer-tagline">Building scalable solutions with modern technologies</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <div className="footer-links">
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/projects">Projects</a>
            <a href="/contact">Contact</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Connect</h4>
          <div className="social-links">
            <a href="https://www.linkedin.com/in/kavindu-herath-a26663309/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/kavinduh" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://gitlab.com/dashboard/projects/personal" target="_blank" rel="noopener noreferrer">
              GitLab
            </a>
            <a href="mailto:kavinduh466@gmail.com">
              Email
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Kavindu Herath. Built with React.js</p>
      </div>
    </footer>
  );
}

export default Footer;