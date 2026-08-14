import React, { useState, useRef, useEffect } from 'react';
import { aiKnowledgeBase, personalData } from '../data/portfolioData';
import { Bot, Send, Sparkles, Terminal, RefreshCw } from 'lucide-react';

const AiChatWidget = () => {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: `Hello! I'm **Abhinesh's Portfolio AI Assistant**. Ask me any question about his technical background, projects, skills, education, or contact details.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const presetQuestions = [
    "What AI projects has Abhinesh built?",
    "Tell me about his technical skills",
    "Where did he study MCA?",
    "Is he available for hire?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (queryText) => {
    const query = queryText || inputQuery;
    if (!query.trim()) return;

    const userMsg = {
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let botAnswer = "I'm not completely sure about that specific detail, but Abhinesh is an Aspiring AI Engineer & Full Stack Developer who loves building intelligent software solutions. Feel free to reach out via email at " + personalData.email;

      const lowerQuery = query.toLowerCase();
      for (const item of aiKnowledgeBase) {
        if (item.keywords.some((kw) => lowerQuery.includes(kw))) {
          botAnswer = item.answer;
          break;
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: botAnswer,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 500);
  };

  return (
    <section id="ai-bot" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        {/* Section Title */}
        <div className="section-title-wrapper">
          <span className="section-sub">
            <Bot size={16} /> Interactive Assistant
          </span>
          <h2 className="section-title">Ask Abhinesh AI Assistant</h2>
          <p className="section-desc">
            Have a question about my experience or projects? Chat with this AI assistant trained on my background.
          </p>
        </div>

        {/* Chat Terminal Window */}
        <div
          className="glass-card"
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.12)'
          }}
        >
          {/* Terminal Header */}
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.95)',
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  background: 'rgba(99, 102, 241, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#818cf8'
                }}
              >
                <Bot size={16} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.92rem', color: '#fff' }}>Portfolio AI Assistant</h4>
                <span style={{ fontSize: '0.7rem', color: '#34d399', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} /> Active & Ready
                </span>
              </div>
            </div>

            <button
              onClick={() =>
                setMessages([
                  {
                    sender: 'bot',
                    text: `Hello! I'm **Abhinesh's Portfolio AI Assistant**. Ask me any question about his technical background, projects, skills, education, or contact details.`,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  }
                ])
              }
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-mono)'
              }}
            >
              <RefreshCw size={14} /> Reset
            </button>
          </div>

          {/* Messages Area */}
          <div
            style={{
              padding: '24px',
              minHeight: '300px',
              maxHeight: '400px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              background: '#0e1422'
            }}
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  gap: '10px'
                }}
              >
                {msg.sender === 'bot' && (
                  <div
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      background: 'rgba(99, 102, 241, 0.15)',
                      border: '1px solid rgba(99, 102, 241, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#818cf8',
                      flexShrink: 0
                    }}
                  >
                    <Bot size={15} />
                  </div>
                )}

                <div
                  style={{
                    maxWidth: '75%',
                    padding: '12px 16px',
                    borderRadius: msg.sender === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                    background: msg.sender === 'user' ? '#4f46e5' : 'rgba(255, 255, 255, 0.05)',
                    border: msg.sender === 'user' ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                    color: '#fff',
                    fontSize: '0.9rem',
                    lineHeight: 1.6
                  }}
                >
                  <p>{msg.text}</p>
                  <span style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.4)', marginTop: '4px', display: 'block', textAlign: 'right' }}>
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#818cf8', fontSize: '0.82rem', fontFamily: 'var(--font-mono)' }}>
                <Sparkles size={14} className="pulse-glow" /> AI Assistant is searching knowledge base...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div style={{ padding: '12px 20px', background: 'rgba(15, 23, 42, 0.8)', borderTop: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Terminal size={12} /> Prompts:
            </span>
            {presetQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                style={{
                  background: 'rgba(99, 102, 241, 0.08)',
                  border: '1px solid rgba(99, 102, 241, 0.2)',
                  color: '#a5b4fc',
                  fontSize: '0.78rem',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{
              padding: '14px 20px',
              background: '#0b0f19',
              display: 'flex',
              gap: '12px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <input
              type="text"
              placeholder="Ask a question about Abhinesh..."
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              style={{
                flex: 1,
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '8px',
                padding: '10px 14px',
                color: '#fff',
                fontSize: '0.88rem',
                outline: 'none'
              }}
            />
            <button type="submit" className="btn-primary" style={{ padding: '10px 18px', fontSize: '0.88rem' }}>
              <Send size={15} /> Ask AI
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AiChatWidget;
