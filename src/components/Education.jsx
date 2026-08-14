import React from 'react';
import { education } from '../data/portfolioData';
import { GraduationCap, School, BookOpen, Star, Calendar } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-title-wrapper">
          <span className="section-sub">
            <School size={16} /> Academic Background
          </span>
          <h2 className="section-title">Education & Credentials</h2>
          <p className="section-desc">
            Strong computer science academic foundation with distinguished performance in Master's and Undergraduate studies.
          </p>
        </div>

        {/* Education Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                position: 'relative'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div
                    style={{
                      padding: '10px',
                      borderRadius: '10px',
                      background: 'rgba(99, 102, 241, 0.15)',
                      color: '#818cf8'
                    }}
                  >
                    <GraduationCap size={22} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-code)',
                      color: '#34d399',
                      background: 'rgba(16, 185, 129, 0.12)',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      border: '1px solid rgba(16, 185, 129, 0.25)',
                      fontWeight: 600
                    }}
                  >
                    {edu.grade}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', marginBottom: '6px', color: '#fff' }}>
                  {edu.degree}
                </h3>
                <h5 style={{ color: '#38bdf8', fontSize: '0.92rem', fontWeight: 500, marginBottom: '12px' }}>
                  {edu.institution}
                </h5>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-code)', marginBottom: '16px' }}>
                  <Calendar size={14} /> {edu.period}
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {edu.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
