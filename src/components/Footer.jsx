import React from 'react';
import { ArrowDown } from 'lucide-react';

const Footer = () => {
  const scrollToNext = () => {
    window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        padding: '36px 0',
        background: '#050507',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div className="container">
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          &copy; {new Date().getFullYear()} <span className="gold-logo-text">Abhinesh K Ramesh</span>. All rights reserved. Built with React, Vite & Modern CSS.
        </p>
      </div>

      {/* Floating Scroll Arrow matching reference screenshots */}
      <button
        onClick={scrollToNext}
        className="scroll-down-btn"
        aria-label="Scroll Down"
      >
        <ArrowDown size={18} />
      </button>
    </footer>
  );
};

export default Footer;
