import React from 'react';
import './ExperienceCard.css';

function ExperienceCard({ experience }) {
  return (
    <div className="experience-card">
      <div className="experience-header">
        <div className="experience-title-section">
          <h3 className="experience-role">{experience.role}</h3>
          <div className="experience-company-info">
            <span className="company-name">🏢 {experience.company}</span>
            <span className="experience-type">{experience.type}</span>
          </div>
        </div>
        <div className="experience-meta">
          <div className="experience-duration">📅 {experience.duration}</div>
          <div className="experience-location">📍 {experience.location}</div>
        </div>
      </div>

      <div className="experience-content">
        <div className="responsibilities-section">
          <h4>Key Responsibilities & Achievements:</h4>
          <ul className="responsibilities-list">
            {experience.responsibilities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {experience.achievements && experience.achievements.length > 0 && (
          <div className="achievements-section">
            <h4>Notable Achievements:</h4>
            <div className="achievements-grid">
              {experience.achievements.map((achievement, index) => (
                <div key={index} className="achievement-item">
                  <span className="achievement-icon">🏆</span>
                  {achievement}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="technologies-section">
          <h4>Technologies Used:</h4>
          <div className="tech-tags">
            {experience.technologies.map((tech, index) => (
              <span key={index} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExperienceCard;