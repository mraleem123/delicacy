import React from 'react';
import { ShoppingBag, Facebook, Twitter, Instagram, Youtube, Mail, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.grid}>
          {/* Brand Column */}
          <div style={styles.column}>
            <div style={styles.logo}>
              <ShoppingBag color="#FF6B00" size={28} />
              <span style={styles.logoText}>Delicacy</span>
            </div>
            <p style={styles.address}>
              GymVast, 50th Street, 4th<br />
              Floor, NYC 10022
            </p>
            <div style={styles.socials}>
              <a href="#" style={styles.socialLink}><Facebook size={18} /></a>
              <a href="#" style={styles.socialLink}><Twitter size={18} /></a>
              <a href="#" style={styles.socialLink}><Instagram size={18} /></a>
              <a href="#" style={styles.socialLink}><Youtube size={18} /></a>
            </div>
          </div>

          {/* Categories Column */}
          <div style={styles.column}>
            <h4 style={styles.columnTitle}>Categories</h4>
            <ul style={styles.list}>
              <li><a href="#" style={styles.link}>Fruits & Vegetables</a></li>
              <li><a href="#" style={styles.link}>Dairy Products</a></li>
              <li><a href="#" style={styles.link}>Package Food</a></li>
              <li><a href="#" style={styles.link}>Beverage</a></li>
            </ul>
          </div>

          {/* Useful Links Column */}
          <div style={styles.column}>
            <h4 style={styles.columnTitle}>Useful Links</h4>
            <ul style={styles.list}>
              <li><a href="#" style={styles.link}>Payment & tax</a></li>
              <li><a href="#" style={styles.link}>Terms of Use</a></li>
              <li><a href="#" style={styles.link}>My Account</a></li>
              <li><a href="#" style={styles.link}>Return Policy</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div style={styles.column}>
            <h4 style={styles.columnTitle}>Newsletter</h4>
            <p style={styles.newsletterText}>
              Get 10% Discount with<br />
              Email Newsletter
            </p>
            <div style={styles.subscribe}>
              <div style={styles.inputWrapper}>
                <Mail size={18} color="#4CAF50" />
                <input
                  type="email"
                  placeholder="Your Email..."
                  style={styles.input}
                />
              </div>
              <button style={styles.subscribeBtn}>
                <ArrowRight size={18} color="#FF6B00" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: '#FFF8F0',
    padding: '60px 0 40px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '40px',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '20px',
  },
  logoText: {
    fontSize: '1.4rem',
    fontWeight: 600,
    color: '#333',
  },
  address: {
    fontSize: '0.95rem',
    color: '#666',
    lineHeight: 1.8,
    marginBottom: '20px',
  },
  socials: {
    display: 'flex',
    gap: '12px',
  },
  socialLink: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#666',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  columnTitle: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#333',
    marginBottom: '20px',
  },
  list: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  link: {
    textDecoration: 'none',
    color: '#666',
    fontSize: '0.95rem',
    transition: 'color 0.3s ease',
  },
  newsletterText: {
    fontSize: '0.95rem',
    color: '#666',
    lineHeight: 1.8,
    marginBottom: '20px',
  },
  subscribe: {
    display: 'flex',
    alignItems: 'center',
    borderBottom: '2px solid #333',
    paddingBottom: '8px',
  },
  inputWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flex: 1,
  },
  input: {
    border: 'none',
    background: 'none',
    outline: 'none',
    fontSize: '0.95rem',
    color: '#333',
    width: '100%',
  },
  subscribeBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '5px',
  },
};

export default Footer;