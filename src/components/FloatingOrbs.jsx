import React from 'react';
import { motion } from 'framer-motion';

const FloatingOrbs = () => {
  return (
    <div style={styles.backgroundLayer}>
      <motion.div
        style={{ ...styles.bgOrb, top: '20%', left: '10%', backgroundColor: 'rgba(251, 196, 171, 0.05)' }}
        animate={{ y: [0, -50, 0], x: [0, 30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        style={{ ...styles.bgOrb, top: '60%', right: '15%', backgroundColor: 'rgba(251, 196, 171, 0.03)', width: '40vw', height: '40vw' }}
        animate={{ y: [0, 60, 0], x: [0, -40, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
    </div>
  );
};

const styles = {
  backgroundLayer: {
    position: 'absolute',
    top: 0, left: 0, width: '100%', height: '100%',
    zIndex: 0,
    pointerEvents: 'none',
  },
  bgOrb: {
    position: 'absolute',
    width: '50vw',
    height: '50vw',
    borderRadius: '50%',
    filter: 'blur(80px)',
  },
};

export default FloatingOrbs;
