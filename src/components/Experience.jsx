import React from 'react';
import { experience, education } from '../data/portfolioData';
import { Briefcase, GraduationCap, Award, Calendar } from 'lucide-react';

const Experience = () => {
  const timelineItems = [
    {
      type: 'work',
      date: 'Dec 2024 – Present',
      title: 'Full Stack Developer',
      subtitle: 'Dwija Robotics and Software',
      details: 'Developing frontend and backend web applications, optimizing REST APIs, managing database integrations, and deploying responsive web platforms.',
      skills: ['React.js', 'Node.js', 'REST APIs', 'MySQL', 'Full Stack']
    },
    {
      type: 'edu',
      date: '2024 – 2026',
      title: 'Master of Computer Applications (MCA)',
      subtitle: 'Kannur University Campus',
      details: 'Specializing in software engineering, applied artificial intelligence, machine learning, and advanced database architectures. CGPA: 7.82.',
      skills: ['Python AI/ML', 'Data Structures', 'DBMS', 'Web Engineering']
    },
    {
      type: 'work',
      date: '2025',
      title: 'AI Machine Learning Workshop & Certification',
      subtitle: 'National Workshop on ML & Deep Learning',
      details: 'Trained on supervised and unsupervised machine learning models, neural networks, vector embeddings, and spec-driven AI development workflows.',
      skills: ['Python', 'Scikit-Learn', 'Neural Networks', 'AI Spec']
    },
    {
      type: 'edu',
      date: '2020 – 2023',
      title: 'B.Sc. Computer Science',
      subtitle: 'M.G. College Iritty (Kannur University)',
      details: 'Comprehensive study of computer science fundamentals, programming languages (C, C++, Java, Python), database systems, and algorithms. CGPA: 7.021.',
      skills: ['C++', 'Python', 'Algorithms', 'Computer Networks']
    }
  ];

  return (
    <section id="experience" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        {/* Title matching Reference Image 4 */}
        <div className="section-title-wrapper">
          <h2 className="section-title-centered">
            My <span className="gradient-text-purple">Journey</span>
          </h2>
        </div>

        {/* Vertical Timeline matching Image 4 */}
        <div style={{ position: 'relative', maxWidth: '840px', margin: '0 auto' }}>
          {/* Center Timeline Line */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '0',
              bottom: '0',
              width: '2px',
              background: 'linear-gradient(180deg, #c084fc 0%, #38bdf8 100%)',
              transform: 'translateX(-50%)',
              zIndex: 1
            }}
          />

          {timelineItems.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: isEven ? 'flex-start' : 'flex-end',
                  marginBottom: '40px',
                  position: 'relative'
                }}
              >
                {/* Center Node Icon */}
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '20px',
                    transform: 'translateX(-50%)',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: '#121215',
                    border: '2px solid #c084fc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#c084fc',
                    zIndex: 2,
                    boxShadow: '0 0 15px rgba(192, 132, 252, 0.3)'
                  }}
                >
                  {item.type === 'work' ? <Briefcase size={16} /> : <GraduationCap size={16} />}
                </div>

                {/* Timeline Card */}
                <div
                  className="glass-card"
                  style={{
                    width: 'calc(50% - 30px)',
                    padding: '24px',
                    position: 'relative'
                  }}
                >
                  {/* Date Badge */}
                  <div style={{ marginBottom: '12px' }}>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '4px 12px',
                        borderRadius: '9999px',
                        background: 'rgba(56, 189, 248, 0.1)',
                        color: '#38bdf8',
                        border: '1px solid rgba(56, 189, 248, 0.25)'
                      }}
                    >
                      {item.date}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', color: '#ffffff', fontWeight: 700, marginBottom: '4px' }}>
                    {item.title}
                  </h3>

                  <h5 style={{ fontSize: '0.88rem', color: '#c084fc', fontWeight: 600, marginBottom: '12px' }}>
                    {item.subtitle}
                  </h5>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '16px' }}>
                    {item.details}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {item.skills.map((s, sIdx) => (
                      <span key={sIdx} className="skill-tag-pill" style={{ fontSize: '0.75rem', padding: '3px 10px' }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
