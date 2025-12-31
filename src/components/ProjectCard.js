import React from 'react';
import './ProjectCard.css';

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-header">
        <div className="project-category">{project.category}</div>
        {project.status && (
          <span className={`status-badge ${project.status.toLowerCase().replace(' ', '-')}`}>
            {project.status}
          </span>
        )}
      </div>

      <h3 className="project-title">{project.title}</h3>
      <p className="project-description">{project.description}</p>

      {project.company && (
        <div className="project-company">
          <span className="company-badge">🏢 {project.company}</span>
        </div>
      )}

      <div className="tech-stack">
        {project.tech.slice(0, 6).map((tech, index) => (
          <span key={index} className="tech-tag">{tech}</span>
        ))}
        {project.tech.length > 6 && (
          <span className="tech-tag more">+{project.tech.length - 6} more</span>
        )}
      </div>

      <div className="project-features">
        <strong>Key Features:</strong>
        <ul>
          {project.features.slice(0, 4).map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </div>

      <div className="project-footer">
        <div className="project-duration">
          <span className="duration-icon">📅</span>
          {project.duration}
        </div>
        <div className="project-links">
          {project.github && project.github !== '#' && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
              <span className="link-icon">💻</span> Code
            </a>
          )}
          {project.demo && project.demo !== '#' && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
              <span className="link-icon">🚀</span> Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;