import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, ChevronDown, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../shared/Button';

const FAQ = {
  'phishing': "Phishing is a trick where hackers pretend to be someone else (like a bank) to steal your info. Always check the URL!",
  'password': "A strong password has 12+ chars, symbols, numbers, and both case letters. Never reuse them!",
  'https': "HTTPS means your connection is encrypted. Never enter passwords on sites that only have HTTP.",
  'score': "Your security score improves as you use strong passwords and pass simulations!",
  'hello': "Hello! I'm CyberGuard AI. Ask me about digital safety.",
  'default': "I'm not sure about that. Try asking about 'phishing', 'passwords', or 'HTTPS'."
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your Cyber Assistant. How can I help you stay safe today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { text: userMsg, sender: 'user' }]);
    setInput('');

    setTimeout(() => {
      let response = FAQ['default'];
      const lowInput = userMsg.toLowerCase();
      for (let key in FAQ) {
        if (lowInput.includes(key)) {
          response = FAQ[key];
          break;
        }
      }
      setMessages(prev => [...prev, { text: response, sender: 'bot' }]);
    }, 600);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-2xl z-40 transition-transform hover:scale-110 active:scale-95 ${isOpen ? 'scale-0' : 'scale-100'}`}
      >
        <MessageSquare size={28} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-8 right-8 w-[350px] max-h-[500px] glass-card flex flex-col z-50 overflow-hidden"
          >
            <div className="p-4 bg-primary text-white flex items-center justify-between font-bold font-mono">
              <div className="flex items-center gap-2">
                <Bot size={20} /> Cyber Assistant
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded transition-colors">
                <ChevronDown size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 min-h-[300px]">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === 'bot' 
                      ? 'bg-surface-glass self-start rounded-bl-none' 
                      : 'bg-primary text-white self-end rounded-br-none shadow-lg'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 border-t border-white/10 bg-white/5 flex gap-2">
              <input 
                type="text" 
                placeholder="Ask me anything..." 
                className="flex-1 bg-surface-glass border border-border rounded-full px-4 py-2 text-sm outline-none focus:border-primary"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-hover transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;
