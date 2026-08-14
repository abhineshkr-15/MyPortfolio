import React from 'react';
import { personalData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { Mail, Phone, MapPin, MessageSquare, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        {/* Section Title */}
        <div className="section-title-wrapper" style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-sub">
            <MessageSquare size={16} /> Contact & Connect
          </span>
          <h2 className="section-title-centered" style={{ marginTop: '8px' }}>
            Get In <span className="gradient-text-purple">Touch</span>
          </h2>
          <p className="section-desc" style={{ margin: '12px auto 0', maxWidth: '580px' }}>
            Open for AI Engineering roles, Full Stack Development opportunities, and technical collaborations.
          </p>
        </div>

        {/* Centered Contact Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
            maxWidth: '1000px',
            margin: '0 auto'
          }}
        >
          {/* Email Card */}
          <a
            href={`mailto:${personalData.email}`}
            className="glass-card"
            style={{
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
              textDecoration: 'none',
              transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              position: 'relative'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = 'rgba(192, 132, 252, 0.4)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(192, 132, 252, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgba(192, 132, 252, 0.2) 0%, rgba(244, 114, 182, 0.1) 100%)',
                  color: '#c084fc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(192, 132, 252, 0.3)'
                }}
              >
                <Mail size={22} />
              </div>
              <ArrowUpRight size={20} color="#a1a1aa" />
            </div>

            <div>
              <span style={{ fontSize: '0.78rem', color: '#a1a1aa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '6px' }}>
                Email Address
              </span>
              <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.98rem', wordBreak: 'break-all' }}>
                {personalData.email}
              </span>
            </div>
          </a>

          {/* Phone Card */}
          <a
            href={`tel:${personalData.phone}`}
            className="glass-card"
            style={{
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
              textDecoration: 'none',
              transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.4)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(56, 189, 248, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(59, 130, 246, 0.1) 100%)',
                  color: '#38bdf8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(56, 189, 248, 0.3)'
                }}
              >
                <Phone size={22} />
              </div>
              <ArrowUpRight size={20} color="#a1a1aa" />
            </div>

            <div>
              <span style={{ fontSize: '0.78rem', color: '#a1a1aa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '6px' }}>
                Phone / WhatsApp
              </span>
              <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.05rem' }}>
                {personalData.phone}
              </span>
            </div>
          </a>

          {/* Location Card */}
          <div
            className="glass-card"
            style={{
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(232, 121, 249, 0.2) 0%, rgba(192, 132, 252, 0.1) 100%)',
                color: '#e879f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(232, 121, 249, 0.3)'
              }}
            >
              <MapPin size={22} />
            </div>

            <div>
              <span style={{ fontSize: '0.78rem', color: '#a1a1aa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '6px' }}>
                Location
              </span>
              <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.98rem' }}>
                {personalData.location}
              </span>
            </div>
          </div>

          {/* LinkedIn Card */}
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card"
            style={{
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
              textDecoration: 'none',
              transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.4)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(56, 189, 248, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(56, 189, 248, 0.15)',
                  color: '#38bdf8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(56, 189, 248, 0.3)'
                }}
              >
                <LinkedinIcon size={22} />
              </div>
              <ArrowUpRight size={20} color="#a1a1aa" />
            </div>

            <div>
              <span style={{ fontSize: '0.78rem', color: '#a1a1aa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '6px' }}>
                Professional Profile
              </span>
              <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.05rem' }}>
                LinkedIn Profile
              </span>
            </div>
          </a>

          {/* GitHub Card */}
          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card"
            style={{
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
              textDecoration: 'none',
              transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <GithubIcon size={22} />
              </div>
              <ArrowUpRight size={20} color="#a1a1aa" />
            </div>

            <div>
              <span style={{ fontSize: '0.78rem', color: '#a1a1aa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '6px' }}>
                Open Source & Code
              </span>
              <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.05rem' }}>
                GitHub Profile
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
