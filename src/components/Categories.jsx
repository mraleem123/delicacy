import React from 'react';
import { ArrowRight } from 'lucide-react';

const Categories = () => {
  const categories = [
    {
      name: 'Fruits',
      items: 22,
      image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=200&h=200&fit=crop',
      bgColor: '#FFF5E6',
      hasArrow: true,
    },
    {
      name: 'Vegetables',
      items: 22,
      image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=200&h=200&fit=crop',
      bgColor: '#E8F5E9',
      hasArrow: true,
    },
    {
      name: 'Drinks',
      items: 22,
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200&h=200&fit=crop',
      bgColor: '#FCE4EC',
      hasArrow: true,
    },
    {
      name: 'Fresh Nuts',
      items: 22,
      image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=200&h=200&fit=crop',
      bgColor: '#E3F2FD',
      hasArrow: true,
    },
    {
      name: 'Spices',
      items: 22,
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200&h=200&fit=crop',
      bgColor: '#FFF8E1',
      hasArrow: true,
    },
  ];

  return (
    <section id="categories" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>
            Browse Our Hottest<br />
            <span style={{ color: '#4CAF50' }}>Categories</span>
          </h2>
          <button className="btn-primary">
            Shop Now <ArrowRight size={18} />
          </button>
        </div>

        <div style={styles.grid}>
          {categories.map((cat, index) => (
            <div key={index} className="hover-card" style={{ ...styles.card, background: cat.bgColor }}>
              <img src={cat.image} alt={cat.name} style={styles.image} />
              <h3 style={styles.cardTitle}>{cat.name}</h3>
              <p style={styles.items}>{cat.items} Items</p>
              {cat.hasArrow && (
                <div className="arrow-btn" style={styles.arrowBtn}>
                  <ArrowRight size={20} color="#fff" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '80px 0',
    background: '#fff',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '40px',
    flexWrap: 'wrap',
    gap: '20px',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 600,
    color: '#222',
    lineHeight: 1.3,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '20px',
  },
  card: {
    padding: '30px 20px',
    borderRadius: '16px',
    textAlign: 'center',
    position: 'relative',
    transition: 'transform 0.3s ease',
    cursor: 'pointer',
  },
  image: {
    width: '100px',
    height: '100px',
    objectFit: 'cover',
    borderRadius: '50%',
    marginBottom: '15px',
  },
  cardTitle: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#333',
    marginBottom: '5px',
  },
  items: {
    fontSize: '0.9rem',
    color: '#888',
  },
  arrowBtn: {
    position: 'absolute',
    bottom: '-15px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '40px',
    height: '40px',
    background: '#4CAF50',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(76, 175, 80, 0.4)',
  },
};

export default Categories;