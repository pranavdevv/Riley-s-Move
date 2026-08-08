import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const ChatBubble = ({ msg, isInitial }) => {
  return (
    <motion.div 
      initial={isInitial ? false : { opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      style={{
        ...styles.messageRow,
        justifyContent: msg.sender === 'ai' ? 'flex-start' : 'flex-end',
      }}
    >
      <div style={{
        ...styles.messageBubble,
        backgroundColor: msg.sender === 'ai' ? 'var(--bg-panel)' : 'var(--skin-light)',
        color: msg.sender === 'ai' ? 'var(--text-main)' : 'var(--bg-darker)',
        borderBottomLeftRadius: msg.sender === 'ai' ? '4px' : '20px',
        borderBottomRightRadius: msg.sender === 'user' ? '4px' : '20px',
      }}>
        {msg.sender === 'ai' && (
          <div style={styles.aiIconWrapper}>
            <Sparkles size={16} color="var(--skin-light)" />
          </div>
        )}
        <div style={styles.messageText}>{msg.text}</div>
      </div>
    </motion.div>
  );
};

const styles = {
  messageRow: {
    display: 'flex',
    marginBottom: '20px',
    width: '100%',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: '16px 20px',
    borderRadius: '20px',
    display: 'flex',
    gap: '12px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.05)',
  },
  aiIconWrapper: {
    display: 'flex',
    alignItems: 'flex-start',
    paddingTop: '2px',
  },
  messageText: {
    fontSize: '16px',
    lineHeight: '1.6',
    fontWeight: '500',
  }
};

export default ChatBubble;
