import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import api from '../services/api';
import './AIAssistant.css';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I am your Gen AI Inventory Assistant. How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    // Add user message
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    
    try {
      // Call Backend API
      const response = await api.create('chat', { question: userMsg.text });
      setMessages(prev => [...prev, { role: 'ai', text: response.answer }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: `Error: ${err.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="ai-assistant-wrapper">
      <h2 className="title">AI Assistant</h2>
      
      <div className="chat-container">
        <div className="chat-history">
          {messages.map((msg, index) => (
            <div key={index} className={`chat-bubble ${msg.role}`}>
              {msg.text}
            </div>
          ))}
          {isLoading && (
            <div className="chat-bubble ai chat-bubble-loading">
              <Loader2 size={16} className="spinner" /> Analyzing business data...
            </div>
          )}
        </div>
        
        <div className="ai-quick-actions">
          {[
            "Which products are low in stock?",
            "Which products should we reorder first?",
            "Which supplier has the most delayed orders?",
            "Why is Processor X1 considered high risk?"
          ].map((suggestion, idx) => (
            <button 
              key={idx} 
              className="btn btn-secondary ai-quick-action-btn"
              onClick={() => {
                setInput(suggestion);
              }}
              disabled={isLoading}
            >
              {suggestion}
            </button>
          ))}
        </div>

        <form className="chat-input-area ai-chat-input-area" onSubmit={handleSend}>
          <input 
            type="text" 
            className="input-field ai-input-flex" 
            placeholder="Ask about inventory, suppliers, or orders..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <button type="submit" className="btn btn-primary ai-submit-btn" disabled={isLoading}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIAssistant;
