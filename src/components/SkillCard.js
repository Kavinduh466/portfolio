import React from 'react';
import './SkillCard.css';

function SkillCard({ category, skills }) {
  return (
    <div className="skill-card-modern">
      <div className="skill-header-modern">
        <h3 className="skill-category-modern">{category}</h3>
      </div>
      <div className="skills-grid-modern">
        {skills.map((skill, index) => (
          <div key={index} className="skill-badge-modern">
            <div className="skill-badge-content">
              <span className="skill-icon-modern">{skill.icon}</span>
              <div className="skill-details">
                <span className="skill-name-modern">{skill.name}</span>
                {skill.years && (
                  <span className="skill-exp-modern">{skill.years}</span>
                )}
              </div>
            </div>
            {skill.level && (
              <div className="skill-level-modern">
                <div className="level-dots">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`dot ${i < Math.round(skill.level / 20) ? 'active' : ''}`}
                    ></span>
                  ))}
                </div>
                <span className="level-text">{skill.level}%</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillCard;