import React from 'react';
import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const OrbButton = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      style={styles.orbContainer}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.8, type: "spring" }}
    >
      <div style={styles.orbWrapper} onClick={() => navigate('/chat')}>
        {/* Animated Glow Layers */}
        <motion.div
          style={{ ...styles.glowLayer, background: 'radial-gradient(circle, var(--skin-color) 0%, transparent 70%)' }}
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.5, 0.8, 0.5],
            rotate: [0, 90, 360]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          style={{ ...styles.glowLayer, background: 'radial-gradient(circle, #ff9a76 0%, transparent 60%)' }}
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.6, 0.9, 0.6],
            rotate: [360, 180, 0]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          style={{ ...styles.glowLayer, background: 'radial-gradient(circle, #fff 0%, transparent 40%)' }}
          animate={{ 
            scale: [0.8, 1.1, 0.8],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Inner Button Core */}
        <motion.div
          style={styles.orbCore}
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px var(--skin-color)' }}
          whileTap={{ scale: 0.95 }}
        >
          <Bot size={32} color="var(--bg-darker)" style={{ zIndex: 10, position: 'relative' }} />
          
          {/* Glassmorphism overlay on core */}
          <div style={styles.coreGlass} />
        </motion.div>
      </div>
      <motion.div 
        style={styles.orbHint}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        Watch what you want!
      </motion.div>
    </motion.div>
  );
};

const styles = {
  orbContainer: {
    position: 'absolute',
    bottom: '8vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 10,
  },
  orbWrapper: {
    position: 'relative',
    width: '120px',
    height: '120px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  glowLayer: {
    position: 'absolute',
    top: '-20%',
    left: '-20%',
    width: '140%',
    height: '140%',
    borderRadius: '50%',
    mixBlendMode: 'screen',
    filter: 'blur(15px)',
    pointerEvents: 'none'
  },
  orbCore: {
    position: 'relative',
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(251, 196, 171, 0.8)',
    boxShadow: '0 0 20px rgba(251, 196, 171, 0.5), inset 0 0 20px rgba(255,255,255,0.5)',
    overflow: 'hidden'
  },
  coreGlass: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 100%)',
    borderRadius: '50%',
    pointerEvents: 'none'
  },
  orbHint: {
    marginTop: '24px',
    fontSize: '14px',
    color: 'var(--skin-light)',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    fontWeight: '700',
    textShadow: '0 0 15px rgba(253, 224, 210, 0.5)',
  }
};

export default OrbButton;
