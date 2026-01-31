import React from 'react';
import { Heart, ShoppingCart, ArrowRight } from 'lucide-react';

const Products = () => {
  const products = [
    {
      name: 'Farm fresh organic fruits 250g',
      category: 'Fresh Items',
      price: 7.99,
      image: 'https://images.unsplash.com/photo-1596363505729-4190a9506133?w=300&h=300&fit=crop',
      discount: 25,
    },
    {
      name: 'Farm fresh organic fruits 250g',
      category: 'Fresh Items',
      price: 7.99,
      image: 'https://images.unsplash.com/photo-1603052875302-d376b7c0638a?w=300&h=300&fit=crop',
      discount: 25,
    },
    {
      name: 'Farm fresh organic fruits 250g',
      category: 'Fresh Items',
      price: 7.99,
      image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&h=300&fit=crop',
      discount: 25,
    },
    {
      name: 'Farm fresh organic fruits 250g',
      category: 'Fresh Items',
      price: 7.99,
      image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300&h=300&fit=crop',
      discount: 25,
    },
    {
      name: 'Farm fresh organic fruits 250g',
      category: 'Fresh Items',
      price: 7.99,
      image: 'https://images.unsplash.com/photo-1528821128474-27f963b062bf?w=300&h=300&fit=crop',
      discount: 25,
    },
    {
      name: 'Farm fresh organic fruits 250g',
      category: 'Fresh Items',
      price: 7.99,
      image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=300&fit=crop',
      discount: 25,
    },
  ];

  return (
    <section id="products" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>
            Most Popular <span style={{ color: '#4CAF50' }}>Products</span>
          </h2>
          <button className="btn-primary">
            Shop Now <ArrowRight size={18} />
          </button>
        </div>

        <div style={styles.grid}>
          {products.map((product, index) => (
            <div key={index} className="card hover-card" style={styles.card}>
              <div style={styles.discountBadge}>-{product.discount}%</div>
              <button style={styles.wishlistBtn}>
                <Heart size={20} color="#999" />
              </button>
              <img src={product.image} alt={product.name} style={styles.image} />
              <div style={styles.info}>
                <p style={styles.category}>{product.category}</p>
                <h3 style={styles.name}>{product.name}</h3>
                <div style={styles.footer}>
                  <span style={styles.price}>${product.price.toFixed(2)}/kg</span>
                  <button style={styles.cartBtn}>
                    <ShoppingCart size={18} color="#fff" />
                  </button>
                </div>
              </div>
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
    background: '#f8f8f8',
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
    fontSize: '1.8rem',
    fontWeight: 600,
    color: '#222',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '25px',
  },
  card: {
    background: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    position: 'relative',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    transition: 'transform 0.3s ease',
  },
  discountBadge: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    background: '#FF6B00',
    color: '#fff',
    padding: '5px 12px',
    borderRadius: '4px',
    fontSize: '0.8rem',
    fontWeight: 600,
    clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)',
    zIndex: 10,
  },
  wishlistBtn: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    zIndex: 10,
  },
  image: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    display: 'block',
  },
  info: {
    padding: '20px',
  },
  category: {
    fontSize: '0.85rem',
    color: '#888',
    marginBottom: '8px',
  },
  name: {
    fontSize: '1rem',
    fontWeight: 600,
    color: '#333',
    marginBottom: '15px',
    lineHeight: 1.4,
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#FF6B00',
  },
  cartBtn: {
    width: '40px',
    height: '40px',
    background: '#4CAF50',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.3s ease',
  },
};

export default Products;