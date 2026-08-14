import React from 'react';
import { personalData } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        {/* Section Title matching Reference Image 2 */}
        <div className="section-title-wrapper">
          <h2 className="section-title-centered">
            About <span className="gradient-text-purple">Me</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '36px', alignItems: 'flex-start' }}>
          {/* Left Column: Profile Card + Stat Boxes matching Reference Image 2 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div
              style={{
                width: '100%',
                aspectRatio: '1/1',
                borderRadius: '24px',
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                background: '#121215',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6), 0 0 30px rgba(192, 132, 252, 0.15)'
              }}
            >
              {/* Full cover image filling the entire square card */}
              <img
                src={personalData.aboutPhoto || personalData.photo}
                alt={personalData.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 25%',
                  display: 'block'
                }}
              />

              {/* Bottom Gradient Glass Caption Overlay */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '20px 24px',
                  background: 'linear-gradient(180deg, rgba(9, 9, 11, 0) 0%, rgba(9, 9, 11, 0.75) 35%, rgba(9, 9, 11, 0.95) 100%)',
                  backdropFilter: 'blur(8px)',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  textAlign: 'center'
                }}
              >
                <h3 style={{ fontSize: '1.3rem', color: '#ffffff', fontWeight: 700, marginBottom: '4px', textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>
                  {personalData.name}
                </h3>
                <p style={{ color: '#c084fc', fontSize: '0.88rem', fontWeight: 600, margin: 0, textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>
                  {personalData.role}
                </p>
              </div>
            </div>

            {/* 3 Stat Boxes underneath matching Image 2 */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              <div className="glass-card" style={{ padding: '16px 10px', textAlign: 'center' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', display: 'block' }}>
                  6+
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Projects</span>
              </div>

              <div className="glass-card" style={{ padding: '16px 10px', textAlign: 'center' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#38bdf8', display: 'block' }}>
                  1
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Experience</span>
              </div>

              <div className="glass-card" style={{ padding: '16px 10px', textAlign: 'center' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#c084fc', display: 'block' }}>
                  5+
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Credentials</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Card matching Reference Image 2 */}
          <div className="glass-card" style={{ padding: '36px' }}>
            <h3 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '16px', fontWeight: 700 }}>
              Full Stack & AI Engineer
            </h3>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.8, marginBottom: '18px' }}>
              I am a passionate MCA postgraduate specializing in Full Stack Engineering and Applied Artificial Intelligence. My technical journey is defined by a deep interest in building intelligent natural language synthesis systems, vector recommendation engines, and scalable web applications using React.js, Node.js, Python, and modern database solutions.
            </p>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.8, marginBottom: '18px' }}>
              With hands-on software development experience at Dwija Robotics and Software, I have honed my skills in creating seamless digital interfaces, integrating complex REST APIs, and optimizing client-side performance. Beyond traditional web engineering, I actively build AI projects such as CineMood AI (vector similarity engine) and Document Q&A Assistant.
            </p>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.8, marginBottom: '28px' }}>
              I thrive on solving complex engineering problems and continuous learning. As an adaptable developer and self-motivated collaborator, I aim to merge enterprise software development with cutting-edge AI innovation.
            </p>

            {/* Trailing Highlight Tags matching Image 2 */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <span className="skill-tag-pill" style={{ color: '#cbd5e1', borderColor: 'rgba(255, 255, 255, 0.15)' }}>
                Fast Learner
              </span>
              <span className="skill-tag-pill" style={{ color: '#38bdf8', borderColor: 'rgba(56, 189, 248, 0.3)' }}>
                Problem Solver
              </span>
              <span className="skill-tag-pill" style={{ color: '#e879f9', borderColor: 'rgba(232, 121, 249, 0.3)' }}>
                Collaborative
              </span>
              <span className="skill-tag-pill" style={{ color: '#f59e0b', borderColor: 'rgba(245, 158, 11, 0.3)' }}>
                AI Visionary
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
