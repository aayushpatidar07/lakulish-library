/**
 * Chatbot Component
 * Floating premium chatbot with quick prompts and fallback responses.
 */
import React, { useEffect, useRef, useState } from 'react';
import apiService from '../assets/apiService';
import './Chatbot.css';

const quickPrompts = ['Pricing details', 'Premium features', 'Library timings'];

const getFallbackResponse = (message) => {
  const input = message.toLowerCase();

  if (input.includes('price') || input.includes('plan') || input.includes('pricing')) {
    return 'Basic starts at ₹299/month and Premium is ₹699/month with smart controls and priority seating.';
  }

  if (input.includes('premium') || input.includes('feature') || input.includes('benefit')) {
    return 'Premium includes smart fan and light control, 24/7 access, and priority seating recommendations.';
  }

  if (input.includes('time') || input.includes('hour') || input.includes('open')) {
    return 'The library is open all day. Premium members get seamless 24/7 access.';
  }

  if (input.includes('contact') || input.includes('support')) {
    return 'You can contact us at support@lakulish.com or call 096696 62565.';
  }

  return 'I can help with plans, smart controls, timings, and support. Ask me anything about Lakulish Library.';
};

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Welcome to Lakulish Library. I can help you with memberships, facilities, and premium features.'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const cleanText = text.trim();
    if (!cleanText || loading) {
      return;
    }

    setMessages((prev) => [...prev, { type: 'user', text: cleanText }]);
    setInputValue('');
    setLoading(true);

    try {
      const response = await apiService.chatbot.sendMessage(cleanText);
      const botText = response?.bot_response || getFallbackResponse(cleanText);
      setMessages((prev) => [...prev, { type: 'bot', text: botText }]);
    } catch (error) {
      setMessages((prev) => [...prev, { type: 'bot', text: getFallbackResponse(cleanText) }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await sendMessage(inputValue);
  };

  return (
    <div className="chatbot-container">
      <button
        type="button"
        className="chatbot-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        title={isOpen ? 'Close AI Assistant' : 'Open AI Assistant'}
      >
        <span>AI</span>
      </button>

      {isOpen && (
        <div className="chatbot-window animate-slideInRight">
          <div className="chatbot-header">
            <div>
              <h3>Lakulish Assistant</h3>
              <p>Typically replies in a few seconds</p>
            </div>
            <button type="button" className="close-btn" onClick={() => setIsOpen(false)}>
              ×
            </button>
          </div>

          <div className="chatbot-quick-actions">
            {quickPrompts.map((prompt) => (
              <button key={prompt} type="button" onClick={() => sendMessage(prompt)}>
                {prompt}
              </button>
            ))}
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div key={`${message.type}-${index}`} className={`message message-${message.type}`}>
                <div className="message-content">
                  {message.text.split('\n').map((line, lineIndex) => (
                    <div key={`${index}-${lineIndex}`}>{line}</div>
                  ))}
                </div>
              </div>
            ))}

            {loading && (
              <div className="message message-bot">
                <div className="message-content typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef}></div>
          </div>

          <form onSubmit={handleSubmit} className="chatbot-input">
            <input
              type="text"
              placeholder="Ask about plans, access, or smart controls"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              disabled={loading}
            />
            <button type="submit" disabled={loading}>
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Chatbot;
