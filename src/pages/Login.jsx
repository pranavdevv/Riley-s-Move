import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Film, User, Lock } from 'lucide-react';
import FloatingOrbs from '../components/FloatingOrbs';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    // Mock login success
    navigate('/home');
  };

  return (
    <div style={styles.container}>
      {/* Background Decor */}
      <FloatingOrbs />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="glass-panel"
        style={styles.card}
      >
        <div style={styles.header}>
          <div style={styles.iconWrapper}>
            <Film size={32} color="var(--bg-darker)" />
          </div>
          <h2 style={styles.title}>CineSync AI</h2>
          <p style={styles.subtitle}>Your personal movie booking assistant</p>
        </div>

        <form onSubmit={handleLogin} style={styles.form}>
          {error && <div style={styles.error}>{error}</div>}
          
          <div style={styles.inputGroup}>
            <User size={20} style={styles.inputIcon} />
            <input 
              type="email" 
              placeholder="Email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>
          
          <div style={styles.inputGroup}>
            <Lock size={20} style={styles.inputIcon} />
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>
          
          <button type="submit" className="btn-primary" style={styles.button}>
            Sign In
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: '20px'
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    padding: '40px',
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '30px'
  },
  header: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px'
  },
  iconWrapper: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'var(--skin-color)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '10px'
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: 'var(--skin-color)',
    margin: 0
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--text-muted)',
    margin: 0
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  inputGroup: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  },
  inputIcon: {
    position: 'absolute',
    left: '16px',
    color: 'var(--text-muted)'
  },
  input: {
    width: '100%',
    paddingLeft: '48px',
  },
  button: {
    width: '100%',
    marginTop: '10px',
    padding: '14px',
    fontSize: '16px'
  },
  error: {
    color: '#ff6b6b',
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    padding: '10px',
    borderRadius: '8px',
    fontSize: '14px',
    textAlign: 'center'
  }
};

export default Login;
