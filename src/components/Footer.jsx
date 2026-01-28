import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaSnapchatGhost, FaTwitter, FaFacebookF } from 'react-icons/fa';
import '../styles/FooterStyles.css';

function Footer() {
  return (
    <div className="footer-basic">
      <footer>
        <div className="social">
          <a href="#" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="#" aria-label="Snapchat">
            <FaSnapchatGhost />
          </a>
          <a href="#" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="#" aria-label="Facebook">
            <FaFacebookF />
          </a>
        </div>
        <ul className="list-inline">
          <li className="list-inline-item">
            <Link to="/">Home</Link>
          </li>
          <li className="list-inline-item">
            <Link to="/liked">Liked</Link>
          </li>
          <li className="list-inline-item">
            <Link to="/offers">Offers</Link>
          </li>
          <li className="list-inline-item">
            <Link to="/profile">Profile</Link>
          </li>
          <li className="list-inline-item">
            <a href="#">Terms</a>
          </li>
          <li className="list-inline-item">
            <a href="#">Privacy Policy</a>
          </li>
        </ul>
        <p className="copyright">WeSuap © 2026</p>
      </footer>
    </div>
  );
}

export default Footer;
