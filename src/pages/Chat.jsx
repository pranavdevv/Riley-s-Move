import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ChatBubble from '../components/ChatBubble';
import PageHeader from '../components/PageHeader';
import FloatingOrbs from '../components/FloatingOrbs';

const INITIAL_MESSAGE_ID = 1;

const Chat = () => {
  const [messages, setMessages] = useState([
    { id: INITIAL_MESSAGE_ID, text: "Hello! I'm CineSync AI. What kind of movie are you in the mood for today?", sender: 'ai' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatAreaRef = useRef(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    if (chatAreaRef.current) {
      chatAreaRef.current.scrollTop = chatAreaRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    const timer = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timer);
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newUserMsg = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = { 
        id: Date.now() + 1, 
        text: "That sounds great! I can recommend some excellent choices based on that. Would you prefer a classic or something more recent?", 
        sender: 'ai' 
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div style={styles.container}>
      {/* Floating Animated Background Orbs */}
      <FloatingOrbs />

      {/* Header */}
      <PageHeader title="CineSync Assistant" />

      {/* Chat Area */}
      <div ref={chatAreaRef} style={styles.chatArea}>
        <div style={styles.messagesContainer}>
          <AnimatePresence>
            {messages.map((msg) => (
              <ChatBubble key={msg.id} msg={msg} isInitial={msg.id === INITIAL_MESSAGE_ID} />
            ))}
            
            {isTyping && (
              <motion.div 
                key="typing"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                style={{ ...styles.messageRow, justifyContent: 'flex-start' }}
              >
                <div style={{ ...styles.messageBubble, backgroundColor: 'var(--bg-panel)' }}>
                  <div style={styles.typingIndicator}>
                    <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} style={styles.dot} />
                    <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.15 }} style={styles.dot} />
                    <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.3 }} style={styles.dot} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div />
        </div>
      </div>

      {/* Floating Input Area */}
      <div style={styles.floatingInputWrapper}>
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 25, delay: 0.2 }}
          style={styles.floatingInputArea}
        >
        <form onSubmit={handleSend} style={styles.inputForm}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Tell CineSync what you want to watch..."
            style={styles.input}
          />
          <motion.button 
            type="submit" 
            style={{ ...styles.sendBtn, backgroundColor: inputValue.trim() ? 'var(--skin-color)' : 'rgba(251, 196, 171, 0.2)' }} 
            disabled={!inputValue.trim()}
            whileHover={inputValue.trim() ? { scale: 1.1 } : {}}
            whileTap={inputValue.trim() ? { scale: 0.9 } : {}}
          >
            <div style={{ display: 'flex', transform: 'translate(-2px, 1px)' }}>
              <Send size={20} color={inputValue.trim() ? "var(--bg-darker)" : "var(--text-muted)"} />
            </div>
          </motion.button>
        </form>
        </motion.div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    backgroundColor: 'var(--bg-darker)',
    position: 'relative',
    overflow: 'hidden',
  },
  chatArea: {
    flex: 1,
    overflowY: 'auto',
    position: 'relative',
    zIndex: 1,
    padding: '0 20px',
    paddingBottom: '120px',
    scrollbarWidth: 'none',
  },
  messagesContainer: {
    display: 'flex',
    flexDirection: 'column',
    maxWidth: '800px',
    margin: '0 auto',
    paddingTop: '20px',
  },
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
  typingIndicator: {
    display: 'flex',
    gap: '6px',
    alignItems: 'center',
    padding: '8px 4px',
  },
  dot: {
    width: '8px',
    height: '8px',
    backgroundColor: 'var(--skin-color)',
    borderRadius: '50%',
  },
  floatingInputWrapper: {
    position: 'absolute',
    bottom: '30px',
    left: 0,
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    padding: '0 20px',
    boxSizing: 'border-box',
    pointerEvents: 'none',
    zIndex: 10,
  },
  floatingInputArea: {
    width: '100%',
    maxWidth: '800px',
    pointerEvents: 'auto',
  },
  inputForm: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 35, 60, 0.65)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(251, 196, 171, 0.15)',
    borderRadius: '40px',
    padding: '8px 8px 8px 24px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
  },
  input: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    color: 'var(--text-main)',
    fontSize: '16px',
    outline: 'none',
    fontFamily: 'inherit',
    marginRight: '12px',
  },
  sendBtn: {
    border: 'none',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
};

export default Chat;
