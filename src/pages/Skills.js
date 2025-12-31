import React, { useState, useEffect } from 'react';
import SkillCard from '../components/SkillCard';
import { skills, certifications } from '../data/skills';
import './Skills.css';

function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const categories = [
    { id: 'all', label: 'All Skills', icon: '🎯' },
    { id: 'backend', label: 'Backend', icon: '🍃' },
    { id: 'frontend', label: 'Frontend', icon: '⚛️' },
    { id: 'mobile', label: 'Mobile', icon: '📱' },
    { id: 'databases', label: 'Databases', icon: '💾' },
    { id: 'devops', label: 'DevOps', icon: '🐳' }
  ];

  return (
    <div className="skills-page">
      <div className="skills-container">
        {/* Header Section */}
        <div className="skills-header">
          <div className="header-content">
            <h1 className="skills-main-title">Technical Skills & Expertise</h1>
            <p className="skills-main-subtitle">
              A comprehensive overview of technologies, frameworks, and tools I use to build 
              scalable, efficient, and modern software solutions
            </p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="skills-stats">
          <div className="stat-card">
            <div className="stat-number">{Object.keys(skills).length}</div>
            <div className="stat-label">Skill Categories</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {skills.languages.length + skills.backend.length + skills.frontend.length}
            </div>
            <div className="stat-label">Technologies Mastered</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">1+</div>
            <div className="stat-label">Years Professional Experience</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {certifications ? certifications.length : 0}+
            </div>
            <div className="stat-label">Certifications</div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          <div className="filter-label">Filter by Category:</div>
          <div className="filter-buttons-container">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span className="cat-icon">{cat.icon}</span>
                <span className="cat-label">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Skills Grid */}
        <div className={`skills-main-grid ${isVisible ? 'visible' : ''}`}>
          {/* Programming Languages */}
          {(activeCategory === 'all' || activeCategory === 'languages') && (
            <div className="skill-section-wrapper">
              <div className="section-header">
                <span className="section-icon">💻</span>
                <h2 className="section-title">Programming Languages</h2>
                <span className="section-count">{skills.languages.length}</span>
              </div>
              <SkillCard category="Core Languages" skills={skills.languages} />
            </div>
          )}

          {/* Backend */}
          {(activeCategory === 'all' || activeCategory === 'backend') && (
            <div className="skill-section-wrapper">
              <div className="section-header">
                <span className="section-icon">🍃</span>
                <h2 className="section-title">Backend Development</h2>
                <span className="section-count">{skills.backend.length}</span>
              </div>
              <SkillCard category="Backend Frameworks & Tools" skills={skills.backend} />
            </div>
          )}

          {/* Frontend */}
          {(activeCategory === 'all' || activeCategory === 'frontend') && (
            <div className="skill-section-wrapper">
              <div className="section-header">
                <span className="section-icon">⚛️</span>
                <h2 className="section-title">Frontend Development</h2>
                <span className="section-count">{skills.frontend.length}</span>
              </div>
              <SkillCard category="Frontend Frameworks & Libraries" skills={skills.frontend} />
            </div>
          )}

          {/* Mobile */}
          {(activeCategory === 'all' || activeCategory === 'mobile') && (
            <div className="skill-section-wrapper">
              <div className="section-header">
                <span className="section-icon">📱</span>
                <h2 className="section-title">Mobile Development</h2>
                <span className="section-count">{skills.mobile.length}</span>
              </div>
              <SkillCard category="Mobile Technologies" skills={skills.mobile} />
            </div>
          )}

          {/* Databases */}
          {(activeCategory === 'all' || activeCategory === 'databases') && (
            <div className="skill-section-wrapper">
              <div className="section-header">
                <span className="section-icon">💾</span>
                <h2 className="section-title">Database Technologies</h2>
                <span className="section-count">{skills.databases.length}</span>
              </div>
              <SkillCard category="Database Management Systems" skills={skills.databases} />
            </div>
          )}

          {/* DevOps */}
          {(activeCategory === 'all' || activeCategory === 'devops') && (
            <div className="skill-section-wrapper">
              <div className="section-header">
                <span className="section-icon">🐳</span>
                <h2 className="section-title">DevOps & Tools</h2>
                <span className="section-count">{skills.devops.length}</span>
              </div>
              <SkillCard category="DevOps, CI/CD & Version Control" skills={skills.devops} />
            </div>
          )}
        </div>

        {/* Core Concepts */}
        <div className="additional-section">
          <div className="section-header-large">
            <span className="section-icon-large">🎯</span>
            <div>
              <h2 className="section-title-large">Core Concepts & Principles</h2>
              <p className="section-subtitle">Fundamental software engineering principles I follow</p>
            </div>
          </div>
          <div className="concepts-container">
            {skills.concepts.map((concept, index) => (
              <div key={index} className="concept-badge">
                <span className="concept-badge-icon">{concept.icon}</span>
                <span className="concept-badge-name">{concept.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture */}
        <div className="additional-section">
          <div className="section-header-large">
            <span className="section-icon-large">🏗️</span>
            <div>
              <h2 className="section-title-large">Architecture & Design Patterns</h2>
              <p className="section-subtitle">Architectural patterns and best practices</p>
            </div>
          </div>
          <div className="architecture-container">
            {skills.architecture.map((arch, index) => (
              <div key={index} className="architecture-item">
                <div className="arch-header">
                  <span className="arch-icon-large">{arch.icon}</span>
                  <h3 className="arch-name">{arch.name}</h3>
                </div>
                <div className="arch-progress">
                  <div className="arch-bar-bg">
                    <div 
                      className="arch-bar-fill" 
                      style={{ width: `${arch.level}%` }}
                    >
                      <span className="arch-bar-label">{arch.level}%</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <div className="certifications-section-new">
            <div className="section-header-large">
              <span className="section-icon-large">🏆</span>
              <div>
                <h2 className="section-title-large">Certifications & Training</h2>
                <p className="section-subtitle">Professional certifications and completed training programs</p>
              </div>
            </div>
            <div className="certs-grid">
              {certifications.map((cert, index) => (
                <div key={index} className="cert-card-new">
                  <div className="cert-ribbon">
                    <span className="cert-ribbon-icon">📜</span>
                  </div>
                  <div className="cert-content">
                    <h3 className="cert-name">{cert.name}</h3>
                    <p className="cert-issuer-name">{cert.issuer}</p>
                    <p className="cert-date-badge">{cert.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Learning Mindset Section */}
        <div className="learning-section">
          <div className="learning-content-wrapper">
            <div className="learning-text">
              <h2 className="learning-title">Continuous Learning & Growth</h2>
              <p className="learning-description">
                Technology evolves rapidly, and I believe staying current is essential for 
                delivering cutting-edge solutions. I'm committed to continuous learning through 
                hands-on projects, documentation, and industry best practices.
              </p>
            </div>
            <div className="learning-principles">
              <div className="principle-item">
                <div className="principle-icon-bg">
                  <span className="principle-icon">📚</span>
                </div>
                <div className="principle-text">
                  <h4>Always Learning</h4>
                  <p>Exploring new technologies, frameworks, and tools</p>
                </div>
              </div>
              <div className="principle-item">
                <div className="principle-icon-bg">
                  <span className="principle-icon">🎯</span>
                </div>
                <div className="principle-text">
                  <h4>Hands-On Practice</h4>
                  <p>Building real-world projects to solidify knowledge</p>
                </div>
              </div>
              <div className="principle-item">
                <div className="principle-icon-bg">
                  <span className="principle-icon">🤝</span>
                </div>
                <div className="principle-text">
                  <h4>Knowledge Sharing</h4>
                  <p>Contributing to community and helping others grow</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;