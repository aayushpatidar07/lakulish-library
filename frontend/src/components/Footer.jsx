/**
 * Footer Component
 * Premium contact and trust footer.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="footer-shell">
        <div className="footer-brand">
          <h3>Lakulish Library</h3>
          <p>AI Powered Smart Study Space</p>
          <p className="footer-description">
            Premium seating, smart controls, and distraction-free study zones built for high-performing learners.
          </p>
        </div>

        <div className="footer-links-group">
          <h4>Product</h4>
          <a href="/#features">Features</a>
          <a href="/#smart-control">Smart Control</a>
          <a href="/#plans">Membership Plans</a>
          <a href="/#testimonials">Reviews</a>
        </div>

        <div className="footer-links-group">
          <h4>Resources</h4>
          <Link to="/plans">Pricing</Link>
          <a href="/#contact">Support</a>
          <a href="/#contact">Terms</a>
          <a href="/#contact">Privacy</a>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: support@lakulish.com</p>
          <p>Phone: 096696 62565</p>
          <p>Address: Siddhi Puram Colony, Indore, Madhya Pradesh 452009</p>
          <p>Open 24/7 for premium members</p>

          <div className="social-links">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              in
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              ig
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
              x
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright {currentYear} Lakulish Library. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
