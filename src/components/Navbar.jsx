import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/NavbarStyles.css';

const randomInRange = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const hue = Math.random() * 360;

  const menuItems = [
    { name: 'HOME', path: '/', x: 30, y: 20 },
    { name: 'LIKED', path: '/liked', x: 60, y: 20 },
    { name: 'OFFERS', path: '/offers', x: 30, y: 70 },
    { name: 'PROFILE', path: '/profile', x: 60, y: 70 }
  ];

  const handleToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="menu" style={{ '--hue': hue }}>
        <input
          type="checkbox"
          id="menu-toggle"
          className="menu__toggle"
          checked={isMenuOpen}
          onChange={handleToggle}
        />
        <label
          htmlFor="menu-toggle"
          className="menu__toggle-label"
        >
        </label>
        <label
          htmlFor="menu-toggle"
          className="menu__toggle-label menu__toggle-label--closer"
        >
          <svg className="menu__icon" preserveAspectRatio="xMinYMin" viewBox="0 0 24 24">
            <path d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z" />
          </svg>
          <svg className="menu__icon" preserveAspectRatio="xMinYMin" viewBox="0 0 24 24">
            <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
          </svg>
        </label>
        <ul className="menu__content">
          {menuItems.map((item, index) => (
            <li
              key={item.name}
              className="menu__item"
              style={{ '--x': item.x, '--y': item.y, '--delay': (index + 1) * 0.1 }}
            >
              <Link
                to={item.path}
                className="menu__link"
                onClick={handleLinkClick}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <svg style={{ position: 'absolute', left: '100%' }}>
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="BLUR" />
            <feColorMatrix
              in="BLUR"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="GOO"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>
    </>
  );
}
