import React from 'react';
import { personalData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { Mail } from 'lucide-react';

const Navbar = () => {
  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 900,
        padding: '20px 0',
        background: 'rgba(8, 8, 10, 0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Left: Gold Serif Logo */}
        <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            className="gold-logo-text"
            style={{
              fontSize: '1.6rem',
              fontWeight: 700,
              color: '#facc15'
            }}
          >
            AKR
          </span>
        </a>

        {/* Right: Social Icon Bar matching reference screenshot */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#a1a1aa', transition: 'color 0.2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#a1a1aa')}
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={19} />
          </a>
          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#a1a1aa', transition: 'color 0.2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#a1a1aa')}
            aria-label="GitHub"
          >
            <GithubIcon size={19} />
          </a>
          <a
            href={`mailto:${personalData.email}`}
            style={{ color: '#a1a1aa', transition: 'color 0.2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#a1a1aa')}
            aria-label="Email"
          >
            <Mail size={19} />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
