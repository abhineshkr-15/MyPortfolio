import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import { GithubIcon } from './BrandIcons';
import { ExternalLink, ArrowRight } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'ai', label: 'AI & Machine Learning' },
    { id: 'web', label: 'Full Stack' },
    { id: 'blockchain', label: 'Web3 & Blockchain' }
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        {/* Title matching Reference Image 5 */}
        <div className="section-title-wrapper">
          <h2 className="section-title-centered">
            Featured <span className="gradient-text-purple">Projects</span>
          </h2>
        </div>

        {/* Filter Capsule Pills matching Image 5 */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '48px'
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={filter === cat.id ? 'btn-capsule-white' : 'btn-capsule-outline'}
              style={{
                padding: '8px 22px',
                fontSize: '0.88rem'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 3-Column Projects Grid matching Image 5 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
            gap: '28px'
          }}
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card"
              style={{
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between'
              }}
            >
              <div>
                {/* Image Banner Container matching Image 5 */}
                <div
                  style={{
                    height: '160px',
                    width: '100%',
                    background: 'linear-gradient(135deg, #18181b 0%, #09090b 100%)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px'
                  }}
                >
                  {/* Decorative chart pattern matching Image 5 screenshot */}
                  <svg width="100%" height="80%" viewBox="0 0 300 100" fill="none" opacity="0.35">
                    <path d="M0 80 Q 50 20, 100 60 T 200 30 T 300 70" stroke="#c084fc" strokeWidth="3" fill="none" />
                    <path d="M0 90 Q 60 40, 120 70 T 220 20 T 300 50" stroke="#38bdf8" strokeWidth="2" fill="none" />
                  </svg>
                  
                  <span
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 600,
                      padding: '3px 10px',
                      borderRadius: '6px',
                      background: 'rgba(0, 0, 0, 0.7)',
                      color: '#c084fc',
                      border: '1px solid rgba(192, 132, 252, 0.3)'
                    }}
                  >
                    {project.badge}
                  </span>
                </div>

                {/* Content Container */}
                <div style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '1.25rem', color: '#fff', fontWeight: 700, marginBottom: '6px' }}>
                    {project.title}
                  </h3>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '20px', minHeight: '65px' }}>
                    {project.summary}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                    {project.tech.slice(0, 4).map((tech) => (
                      <span key={tech} className="skill-tag-pill" style={{ fontSize: '0.75rem', padding: '3px 10px' }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div style={{ padding: '16px 24px 24px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <button
                  onClick={() => setSelectedProject(project)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#c084fc',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: 0
                  }}
                >
                  View Details <ArrowRight size={15} />
                </button>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  aria-label="GitHub Repository"
                >
                  <GithubIcon size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;
