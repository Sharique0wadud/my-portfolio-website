import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Track scroll position for header shrinking
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section for highlight
  const activeSection = useIntersectionObserver(
    navItems.map((item) => item.id)
  );

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className={`navbar-wrapper ${isScrolled ? 'shrunk' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo */}
        <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="nav-logo">
          SW<span className="logo-dot">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                >
                  {item.name}
                  <span className="nav-underline" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA Button */}
        <div className="navbar-cta-wrapper">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="navbar-cta-btn"
          >
            Hire Me <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Hamburger Toggle */}
        <button
          className="hamburger-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-nav-panel ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-links">
          {navItems.map((item, index) => (
            <li key={item.id} style={{ '--index': index }}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`mobile-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.name}
              </a>
            </li>
          ))}
          <li style={{ '--index': navItems.length }}>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="mobile-cta-link"
            >
              Hire Me
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
