import React from 'react';
import { ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <section id="about" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.content}>
          <div style={styles.imageWrapper}>
            <img
              className="hover-img"
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&h=500&fit=crop"
              alt="Fresh Vegetables"
              style={styles.image}
            />
            <div style={styles.greenSplash}></div>
          </div>

          <div style={styles.textContent}>
            <span style={styles.subtitle}>ABOUT US</span>
            <p style={styles.text}>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Iusto unde dignissimos minima dolorem cumque. Quia qui
              accusamus amet, doloremque odio in et eius eaque
              beatae ipsum, sit mollitia? Quas, exercitationem?
            </p>
            <p style={styles.text}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Corrupti, nemo obcaecati.
            </p>
            <button className="btn-primary">
              Learn More <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '100px 0',
    background: '#fff',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  content: {
    display: 'flex',
    alignItems: 'center',
    gap: '60px',
    flexWrap: 'wrap',
  },
  imageWrapper: {
    flex: '1 1 400px',
    position: 'relative',
  },
  image: {
    width: '100%',
    maxWidth: '450px',
    height: '450px',
    objectFit: 'cover',
    borderRadius: '50%',
    position: 'relative',
    zIndex: 2,
  },
  greenSplash: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: '-20px',
    left: '-20px',
    background: 'radial-gradient(circle, rgba(76, 175, 80, 0.3) 0%, transparent 70%)',
    borderRadius: '50%',
    zIndex: 1,
  },
  textContent: {
    flex: '1 1 400px',
  },
  subtitle: {
    color: '#4CAF50',
    fontSize: '0.9rem',
    fontWeight: 600,
    letterSpacing: '1px',
    marginBottom: '20px',
    display: 'block',
  },
  text: {
    fontSize: '1rem',
    color: '#666',
    lineHeight: 1.8,
    marginBottom: '20px',
  },
};

export default About;