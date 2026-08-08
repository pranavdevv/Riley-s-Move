import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PageHeader = ({ title, backTo = '/home' }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={styles.header}
    >
      <button onClick={() => navigate(backTo)} style={styles.backBtn}>
        <ArrowLeft size={24} />
      </button>
      <div style={styles.headerTitle}>{title}</div>
      <div style={{ width: 40 }} /> {/* Spacer */}
    </motion.div>
  );
};

const styles = {
  header: {
    position: 'relative',
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 24px',
    background: 'linear-gradient(to bottom, rgba(6,13,23,0.9) 0%, rgba(6,13,23,0) 100%)',
  },
  backBtn: {
    background: 'rgba(251, 196, 171, 0.1)',
    border: '1px solid rgba(251, 196, 171, 0.2)',
    color: 'var(--skin-color)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
  },
  headerTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#fff',
    letterSpacing: '1.5px',
    textShadow: '0 0 20px rgba(253, 224, 210, 0.4)',
  },
};

export default PageHeader;
