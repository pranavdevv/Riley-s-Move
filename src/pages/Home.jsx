import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import OrbButton from '../components/OrbButton';

const MOVIE_POSTERS = [
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1925',
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=2070',
  'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=2070'
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % MOVIE_POSTERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={styles.container}>
      {/* Background Carousel */}
      <div style={styles.carouselWrapper}>
        <AnimatePresence initial={false}>
          <motion.img
            key={currentSlide}
            src={MOVIE_POSTERS[currentSlide]}
            alt="Movie Poster"
            style={styles.backgroundImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.5, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </AnimatePresence>
        <div style={styles.overlay} />
      </div>

      {/* Content */}
      <div style={styles.content}>
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, type: "spring", stiffness: 50 }}
          style={styles.headerContainer}
        >
          <motion.div 
            style={styles.badge}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Sparkles size={16} />
            <span>AI-Powered Cinematic Journey</span>
          </motion.div>
          <h1 style={styles.heading}>Find Your Next Masterpiece</h1>
          <p style={styles.subheading}>Speak with our AI to uncover the perfect film tailored just for you.</p>
        </motion.div>
      </div>

      {/* Siri-style Orb Button */}
      <OrbButton />
    </div>
  );
};

const styles = {
  container: {
    height: '100vh',
    width: '100vw',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  carouselWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
    backgroundColor: 'var(--bg-dark)'
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(to top, var(--bg-darker) 0%, rgba(6,13,23,0.4) 50%, var(--bg-darker) 100%)',
    zIndex: 1,
  },
  content: {
    position: 'relative',
    zIndex: 2,
    textAlign: 'center',
    padding: '20px',
    maxWidth: '900px',
    marginTop: '-10vh'
  },
  headerContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '24px'
  },
  badge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 20px',
    backgroundColor: 'rgba(251, 196, 171, 0.15)',
    color: 'var(--skin-color)',
    borderRadius: '30px',
    border: '1px solid rgba(251, 196, 171, 0.3)',
    fontSize: '14px',
    fontWeight: '600',
    backdropFilter: 'blur(10px)',
    cursor: 'default'
  },
  heading: {
    fontSize: '56px',
    fontWeight: '800',
    lineHeight: '1.1',
    margin: 0,
    color: 'var(--skin-color)',
    textShadow: '0 0 40px rgba(251, 196, 171, 0.35), 0 0 80px rgba(251, 196, 171, 0.15), 0 8px 30px rgba(0,0,0,0.6)',
    letterSpacing: '-0.5px',
  },
  subheading: {
    fontSize: '20px',
    fontWeight: '500',
    color: 'var(--text-muted)',
    margin: 0,
    maxWidth: '600px',
    lineHeight: '1.6',
    textShadow: '0 0 20px rgba(253, 224, 210, 0.15)',
  }
};

export default Home;
