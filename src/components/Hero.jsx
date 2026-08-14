import React from 'react';
import { personalData } from '../data/portfolioData';
import { User, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="hero"
      style={{
        minHeight: '88vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '120px',
        paddingBottom: '60px',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div className="container" style={{ width: '100%' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '56px',
            alignItems: 'center'
          }}
        >
          {/* Left Column: Text & CTAs matching Reference Image 1 */}
          <div>
            {/* Bold Name */}
            <h1
              style={{
                fontSize: 'clamp(2.8rem, 5.5vw, 4.2rem)',
                lineHeight: 1.1,
                letterSpacing: '0.02em',
                marginBottom: '16px',
                fontWeight: 800,
                color: '#ffffff',
                textTransform: 'uppercase'
              }}
            >
              ABHINESH K RAMESH
            </h1>

            {/* Pink-Purple Subtitle */}
            <h2
              className="gradient-text-purple"
              style={{
                fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)',
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: '24px'
              }}
            >
              Full Stack & AI Engineer
            </h2>

            {/* Concise Bio */}
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.05rem',
                lineHeight: 1.8,
                marginBottom: '36px',
                maxWidth: '560px'
              }}
            >
              I am an MCA postgraduate specializing in Full Stack Development and Artificial Intelligence. I build robust, secure, and user-centric web applications, machine learning engines, and decentralized systems using React, Node.js, Python, Vector Embeddings, and Cloud platforms.
            </p>

            {/* Capsule Pill Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <a href="#projects" className="btn-capsule-white">
                View Work
              </a>
              <a href="#experience" className="btn-capsule-outline">
                My Journey
              </a>
            </div>
          </div>

          {/* Right Column: Portrait Photo Frame Card matching Reference Image 1 */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                width: '100%',
                maxWidth: '380px',
                aspectRatio: '4/4.5',
                borderRadius: '24px',
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(192, 132, 252, 0.1)',
                background: 'linear-gradient(180deg, #18181b 0%, #09090b 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '12px'
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, rgba(192, 132, 252, 0.15) 0%, rgba(244, 114, 182, 0.05) 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '24px'
                }}
              >
                {/* Profile Photo Avatar Frame */}
                <div
                  style={{
                    width: '130px',
                    height: '130px',
                    borderRadius: '24px',
                    background: 'linear-gradient(135deg, #c084fc 0%, #f472b6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '2rem',
                    marginBottom: '18px',
                    boxShadow: '0 12px 35px rgba(192, 132, 252, 0.45)',
                    overflow: 'hidden',
                    border: '2px solid rgba(255, 255, 255, 0.25)',
                    position: 'relative'
                  }}
                >
                  {personalData.photo ? (
                    <img
                      src={personalData.photo}
                      alt={personalData.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center 20%',
                        position: 'relative',
                        zIndex: 2
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  ) : null}
                  <span style={{ position: 'absolute', zIndex: 1 }}>AKR</span>
                </div>
                <h3 style={{ fontSize: '1.3rem', color: '#fff', fontWeight: 700, marginBottom: '6px' }}>
                  Abhinesh K Ramesh
                </h3>
                <span style={{ fontSize: '0.88rem', color: '#c084fc', fontWeight: 600, marginBottom: '16px' }}>
                  Kannur, Kerala, India
                </span>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <span className="skill-tag-pill">MCA Graduate</span>
                  <span className="skill-tag-pill">AI & ML</span>
                  <span className="skill-tag-pill">React & Node</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
