// src/components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer__inner container">
      <div className="footer__grid">
        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo">SAA</div>
          <h3>Southern Africa Alliance on Carbon Markets &amp; Climate Finance</h3>
          <p>Strengthening regional coordination to unlock climate finance and advance sustainable development through high-integrity carbon markets.</p>
          <div className="footer__giz">
            <span>Implemented by <strong>GIZ GmbH</strong> on behalf of <strong>BMZ Germany</strong></span>
          </div>
        </div>

        {/* About */}
        <div className="footer__col">
          <h4>About</h4>
          <ul>
            <li><Link to="/about">Our Mission</Link></li>
            <li><Link to="/about#governance">Governance</Link></li>
            <li><Link to="/members">Member States</Link></li>
            <li><Link to="/about#partners">Partners</Link></li>
            <li><Link to="/about#secretariat">Secretariat</Link></li>
          </ul>
        </div>

        {/* Work */}
        <div className="footer__col">
          <h4>Our Work</h4>
          <ul>
            <li><Link to="/our-work#carbon-markets">Carbon Markets</Link></li>
            <li><Link to="/our-work#article-6">Article 6</Link></li>
            <li><Link to="/our-work#ndcs">NDCs</Link></li>
            <li><Link to="/our-work#capacity">Capacity Building</Link></li>
            <li><Link to="/our-work#mrv">MRV</Link></li>
          </ul>
        </div>

        {/* Connect */}
        <div className="footer__col">
          <h4>Connect</h4>
          <ul>
            <li><Link to="/news">News &amp; Events</Link></li>
            <li><Link to="/resources">Publications</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/login">Member Portal</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Southern Africa Alliance on Carbon Markets &amp; Climate Finance. All rights reserved.</p>
        <div className="footer__legal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Use</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
