import React from 'react';
import { Star, Quote } from 'lucide-react';

const Customers = () => {
  const reviews = [
    {
      text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, ullam sapiente quae veniam asperiores delectus!',
      name: 'Michele Smith',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      rating: 4,
    },
    {
      text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, ullam sapiente quae veniam asperiores delectus!',
      name: 'Michele Smith',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      rating: 4,
    },
    {
      text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, ullam sapiente quae veniam asperiores delectus!',
      name: 'Michele Smith',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      rating: 5,
    },
  ];

  return (
    <section id="customers" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>
          Why Customer's Love Us?
        </h2>

        <div style={styles.grid}>
          {reviews.map((review, index) => (
            <div key={index} className="card hover-card" style={styles.card}>
              <Quote size={24} color="#4CAF50" style={styles.quote} />
              <div style={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < review.rating ? '#FF6B00' : 'none'}
                    color={i < review.rating ? '#FF6B00' : '#ddd'}
                  />
                ))}
              </div>
              <p style={styles.text}>{review.text}</p>
              <div style={styles.author}>
                <img className="hover-img" src={review.image} alt={review.name} style={styles.avatar} />
                <span style={styles.name}>{review.name}</span>
              </div>
              <div style={styles.bottomLine}></div>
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
  title: {
    fontSize: '2rem',
    fontWeight: 600,
    color: '#222',
    textAlign: 'center',
    marginBottom: '50px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
  },
  card: {
    background: '#fff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    position: 'relative',
    overflow: 'hidden',
  },
  quote: {
    marginBottom: '10px',
  },
  stars: {
    display: 'flex',
    gap: '4px',
    marginBottom: '15px',
  },
  text: {
    fontSize: '0.95rem',
    color: '#666',
    lineHeight: 1.7,
    marginBottom: '25px',
  },
  author: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  avatar: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  name: {
    fontSize: '1rem',
    fontWeight: 600,
    color: '#333',
  },
  bottomLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: '#4CAF50',
    borderRadius: '0 0 16px 16px',
  },
};

export default Customers;