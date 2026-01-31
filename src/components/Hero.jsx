import React from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" style={styles.hero}>
      <div style={styles.container}>
        <button style={{ ...styles.navArrow, left: '20px' }}>
          <ChevronLeft size={24} color="#999" />
        </button>

        <div style={styles.content}>
          <div style={styles.textContent}>
            <span style={styles.subtitle}>WE ARE DELICACY</span>
            <h1 className="hero-title" style={styles.title}>
              Choose delicacy<br />
              the best healthy<br />
              chicken salad
            </h1>
            <button className="btn-primary">
              Shop Now <ArrowRight size={18} />
            </button>
          </div>

          <div style={styles.imageContent}>
            <div className="orange-bg" style={styles.orangeBg}></div>
            <img
              className="hero-image hover-img"
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop"
              alt="Healthy Chicken Salad"
              style={styles.heroImage}
            />
            <img
              className="hover-img"
              src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=100&h=100&fit=crop"
              alt="Leaf"
              style={styles.leaf1}
            />
            <img
              className="hover-img"
              src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=80&h=80&fit=crop"
              alt="Leaf"
              style={styles.leaf2}
            />
          </div>
        </div>

        <button style={{ ...styles.navArrow, right: '20px' }}>
          <ChevronRight size={24} color="#999" />
        </button>
      </div>
    </section>
  );
};

const styles = {
  hero: {
    background: '#f8f8f8',
    padding: '60px 0',
    position: 'relative',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    position: 'relative',
  },
  content: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '40px',
    flexWrap: 'wrap',
  },
  textContent: {
    flex: '1 1 400px',
  },
  subtitle: {
    color: '#4CAF50',
    fontSize: '0.9rem',
    fontWeight: 500,
    letterSpacing: '1px',
    marginBottom: '15px',
    display: 'block',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 700,
    color: '#222',
    lineHeight: 1.2,
    marginBottom: '30px',
  },
  imageContent: {
    flex: '1 1 400px',
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  orangeBg: {
    position: 'absolute',
    width: '300px',
    height: '400px',
    background: '#FF8C00',
    borderRadius: '150px 150px 0 0',
    right: '50px',
    bottom: '-60px',
    zIndex: 1,
  },
  heroImage: {
    width: '400px',
    height: '400px',
    objectFit: 'cover',
    borderRadius: '50%',
    position: 'relative',
    zIndex: 2,
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
  },
  leaf1: {
    position: 'absolute',
    width: '60px',
    height: '60px',
    top: '20px',
    right: '80px',
    zIndex: 3,
    transform: 'rotate(45deg)',
  },
  leaf2: {
    position: 'absolute',
    width: '50px',
    height: '50px',
    bottom: '50px',
    left: '100px',
    zIndex: 3,
    transform: 'rotate(-30deg)',
  },
  navArrow: {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '10px',
  },
};

// Responsive styles
const responsiveStyles = document.createElement('style');
responsiveStyles.textContent = `
  @media (max-width: 768px) {
    .hero-title { font-size: 2rem !important; }
    .hero-image { width: 280px !important; height: 280px !important; }
    .orange-bg { width: 200px !important; height: 280px !important; right: 20px !important; }
  }
`;
document.head.appendChild(responsiveStyles);

export default Hero;