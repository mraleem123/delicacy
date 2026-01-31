import React, { useState } from 'react';
import { ShoppingBag, ChevronDown, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  const navLinks = ['Home', 'Categories', 'Products', 'About', 'Customers'];

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.logo}>
          <ShoppingBag color="#FF6B00" size={28} />
          <span style={styles.logoText}>Delicacy</span>
        </div>

        {/* Desktop Nav */}
        <div style={styles.navLinks}>
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setActiveLink(link)}
              style={{
                ...styles.navLink,
                ...(activeLink === link ? styles.activeLink : {}),
              }}
            >
              {link}
            </a>
          ))}
        </div>

       

        {/* Mobile Menu Button */}
        <button style={styles.menuBtn} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div style={styles.mobileNav}>
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => {
                setActiveLink(link);
                setIsOpen(false);
              }}
              style={{
                ...styles.mobileNavLink,
                ...(activeLink === link ? styles.activeLink : {}),
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

const styles = {
  navbar: {
    background: '#fff',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '15px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  logoText: {
    fontSize: '1.3rem',
    fontWeight: 600,
    color: '#333',
  },
  navLinks: {
    display: 'flex',
    gap: '10px',
    '@media (max-width: 768px)': {
      display: 'none',
    },
  },
  navLink: {
    textDecoration: 'none',
    color: '#666',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
  },
  activeLink: {
    background: '#4CAF50',
    color: '#fff',
  },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    '@media (max-width: 768px)': {
      display: 'none',
    },
  },
  userAvatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  userName: {
    fontSize: '0.9rem',
    color: '#333',
  },
  menuBtn: {
    display: 'none',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    '@media (max-width: 768px)': {
      display: 'block',
    },
  },
  mobileNav: {
    display: 'none',
    flexDirection: 'column',
    padding: '20px',
    background: '#fff',
    borderTop: '1px solid #eee',
    '@media (max-width: 768px)': {
      display: 'flex',
    },
  },
  mobileNavLink: {
    textDecoration: 'none',
    color: '#666',
    padding: '12px 16px',
    borderRadius: '20px',
    fontSize: '0.95rem',
  },
};

// Add media query support with inline styles workaround
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @media (max-width: 768px) {
    .nav-links-desktop { display: none !important; }
    .user-profile-desktop { display: none !important; }
    .menu-btn { display: block !important; }
    .mobile-nav { display: flex !important; }
  }
`;
document.head.appendChild(styleSheet);

export default Navbar;