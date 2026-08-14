import React from 'react';
import {
  Code2,
  Atom,
  Server,
  Database,
  BrainCircuit,
  Cloud,
  Terminal,
  Layers,
  Cpu,
  Globe
} from 'lucide-react';

const Skills = () => {
  const topIcons = [
    { name: 'React', icon: Atom, color: '#38bdf8' },
    { name: 'Node.js', icon: Server, color: '#22c55e' },
    { name: 'Python', icon: Code2, color: '#3b82f6' },
    { name: 'MongoDB', icon: Database, color: '#10b981' },
    { name: 'AI / ML', icon: BrainCircuit, color: '#c084fc' },
    { name: 'AWS Cloud', icon: Cloud, color: '#f59e0b' }
  ];

  const skillGroups = [
    {
      category: 'Programming',
      skills: ['Python', 'JavaScript', 'TypeScript', 'C++', 'C', 'SQL']
    },
    {
      category: 'Frontend',
      skills: ['React.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (ES6+)']
    },
    {
      category: 'Backend & DBs',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'MySQL', 'PostgreSQL']
    },
    {
      category: 'AI & Machine Learning',
      skills: ['Python AI/ML', 'Vector Embeddings', 'Natural Language Processing', 'Scikit-Learn', 'Document Synthesis']
    },
    {
      category: 'DevOps & Cloud',
      skills: ['Git', 'GitHub', 'Linux', 'AWS Cloud', 'Vercel', 'Docker']
    },
    {
      category: 'CS Fundamentals',
      skills: ['Data Structures', 'DBMS', 'Operating Systems', 'Networking', 'Software Engineering']
    }
  ];

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        {/* Title matching Reference Image 3 */}
        <div className="section-title-wrapper">
          <h2 className="section-title-centered">
            Skills & <span className="gradient-text-purple">Technologies</span>
          </h2>
        </div>

        {/* Top Brand Icons Bar matching Image 3 */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '48px'
          }}
        >
          {topIcons.map((tech, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: tech.color,
                boxShadow: `0 4px 20px ${tech.color}15`
              }}
            >
              <tech.icon size={28} />
            </div>
          ))}
        </div>

        {/* 6 Category Cards Grid matching Reference Image 3 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px'
          }}
        >
          {skillGroups.map((group, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <h3 style={{ fontSize: '1.15rem', color: '#ffffff', fontWeight: 600 }}>
                {group.category}
              </h3>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {group.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="skill-tag-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
