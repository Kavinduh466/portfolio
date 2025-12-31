import React from 'react';
import ExperienceCard from '../components/ExperienceCard';
import { experience } from '../data/experience';
import './Experience.css';

function Experience() {
  return (
    <div className="experience-page">
      <div className="experience-container">
        <div className="page-header">
          <h1 className="page-title">Professional Experience</h1>
          <p className="page-subtitle">My journey in the software industry</p>
        </div>

        <div className="timeline-section">
          <div className="timeline-line"></div>
          {experience.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-dot"></div>
              <ExperienceCard experience={exp} />
            </div>
          ))}
        </div>

        <div className="experience-summary">
          <h2>Key Highlights</h2>
          <div className="highlights-grid">
            <div className="highlight-card">
              <div className="highlight-icon">🏗️</div>
              <h3>Microservices Architecture</h3>
              <p>
                Designed and implemented scalable microservices-based systems following 
                industry best practices and design patterns.
              </p>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">📋</div>
              <h3>TMF Standards Implementation</h3>
              <p>
                Successfully implemented TMF Open API standards (TMF 634, 639, 622) 
                for telco operations with 100% compliance.
              </p>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">🔒</div>
              <h3>Security & Compliance</h3>
              <p>
                Performed vulnerability assessments and security compliance checks, 
                achieving zero critical vulnerabilities in production.
              </p>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">🚀</div>
              <h3>Deployment & DevOps</h3>
              <p>
                Containerized applications using Docker and managed CI/CD pipelines 
                for seamless deployments.
              </p>
            </div>
          </div>
        </div>

        <div className="skills-acquired">
          <h2>Skills Acquired Through Experience</h2>
          <div className="skills-categories">
            <div className="skill-category">
              <h3>🍃 Backend Development</h3>
              <ul>
                <li>Spring Boot microservices development</li>
                <li>RESTful API design and implementation</li>
                <li>Database design and optimization (PostgreSQL)</li>
                <li>Feign Client for inter-service communication</li>
                <li>REST Template for external API integration</li>
              </ul>
            </div>

            <div className="skill-category">
              <h3>🏗️ Architecture & Design</h3>
              <ul>
                <li>Microservices architecture patterns</li>
                <li>API Gateway implementation</li>
                <li>Service-to-service communication</li>
                <li>Database per service pattern</li>
                <li>Event-driven architecture concepts</li>
              </ul>
            </div>

            <div className="skill-category">
              <h3>🐳 DevOps & Deployment</h3>
              <ul>
                <li>Docker containerization</li>
                <li>GitLab CI/CD pipelines</li>
                <li>Version control with Git</li>
                <li>Environment configuration management</li>
                <li>Deployment automation</li>
              </ul>
            </div>

            <div className="skill-category">
              <h3>📚 Industry Standards</h3>
              <ul>
                <li>TMF Open API standards (634, 639, 622)</li>
                <li>API documentation with Swagger/OpenAPI</li>
                <li>Code review and quality assurance</li>
                <li>Agile development methodologies</li>
                <li>Technical documentation</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="testimonial-section">
          <h2>What I Learned</h2>
          <div className="learning-cards">
            <div className="learning-card">
              <div className="quote-icon">"</div>
              <p>
                Working in a production environment taught me the importance of 
                writing maintainable, scalable code. Every design decision has 
                long-term implications.
              </p>
            </div>

            <div className="learning-card">
              <div className="quote-icon">"</div>
              <p>
                Collaboration with cross-functional teams enhanced my communication 
                skills and understanding of how different pieces fit together in 
                an enterprise system.
              </p>
            </div>

            <div className="learning-card">
              <div className="quote-icon">"</div>
              <p>
                The experience of implementing industry standards like TMF APIs 
                gave me deep insights into telco operations and enterprise-grade 
                software development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;