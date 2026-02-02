import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import "./Header.css";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "About Us", href: "#about" },
    { name: "Locations", href: "#locations" },
    { name: "Franchise", href: "#franchise" },
    { name: "Our Menu", href: "#menu" },
    { name: "ROI Calculator", href: "#roi" },
    { name: "Contact", href: "#contact" },
    { name: "Careers", href: "#careers" },
  ];

  return (
    <header className="header">
      <div className="container header-container">
        {/* Logo */}
        <Link to="/" className="logo-container">
          <img src="/logo.svg" alt="Ubora Eats" className="logo-img" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
          

        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X color="white" /> : <Menu color="white" />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="mobile-nav">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="mobile-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}

          </nav>
        )}
      </div>
    </header>
  );
};
