import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about">
      <div className="about-container">
        <div className="about-header">
          <h1 className="page-title">About Me</h1>
          <p className="page-subtitle">Get to know me better</p>
        </div>

        <div className="about-content">
          <div className="about-intro">
            <div className="profile-section">
              <div className="profile-image-placeholder">
                <span className="profile-emoji">👨‍💻</span>
              </div>
              <div className="profile-info">
                <h2>Kavindu Herath</h2>
                <p className="profile-role">Associate Software Engineer</p>
                <div className="profile-details">
                  <div className="detail-item">
                    <span className="detail-icon">📍</span>
                    <span>Colombo, Sri Lanka</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">🎓</span>
                    <span>BSc in Software Engineering (CGPA: 3.38)</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">🏢</span>
                    <span>Axiata Digital Labs - Software Engineer Intern</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📞</span>
                    <span>+94 76 993 8401</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📧</span>
                    <span>kavinduh466@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-description">
              <h3>Who Am I?</h3>
              <p>
                I'm a fourth-year Software Engineering undergraduate with a passion for building 
                scalable, efficient, and reliable software solutions. Currently working as a 
                <strong> Software Engineer Intern at Axiata Digital Labs</strong>, where I've gained 
                hands-on experience in developing enterprise-grade microservices and backend systems.
              </p>
              <p>
                My journey in software development has been driven by curiosity and a desire to solve 
                real-world problems through technology. I specialize in <strong>backend development</strong>, 
                <strong> microservices architecture</strong>, and <strong>API design</strong>, with expertise 
                in Spring Boot, FastAPI, and .NET Core.
              </p>
              <p>
                What excites me most about software engineering is the opportunity to continuously learn 
                and adapt to new technologies. Whether it's implementing TMF standards, containerizing 
                applications with Docker, or building AI-integrated systems, I approach every challenge 
                as a chance to grow and deliver value.
              </p>
            </div>
          </div>

          <div className="about-sections">
            <div className="section-card">
              <div className="card-icon">🎯</div>
              <h3>My Approach</h3>
              <ul>
                <li><strong>Quality First:</strong> I believe in writing clean, maintainable code that follows best practices and design patterns.</li>
                <li><strong>Continuous Learning:</strong> Technology evolves rapidly, and I stay updated with the latest trends and tools.</li>
                <li><strong>Problem Solver:</strong> I enjoy breaking down complex problems into manageable solutions.</li>
                <li><strong>Team Player:</strong> Collaboration and communication are key to successful project delivery.</li>
              </ul>
            </div>

            <div className="section-card">
              <div className="card-icon">💼</div>
              <h3>Professional Experience</h3>
              <p>
                During my internship at <strong>Axiata Digital Labs</strong>, I've been involved in:
              </p>
              <ul>
                <li>Developing microservices-based Central Repository System for API management</li>
                <li>Implementing TMF Open API standards (TMF 634, 639, 622) for telco operations</li>
                <li>Building RESTful services using Spring Boot with PostgreSQL</li>
                <li>Containerizing applications with Docker and managing deployments</li>
                <li>Performing security vulnerability assessments and compliance checks</li>
              </ul>
            </div>

            <div className="section-card">
              <div className="card-icon">🚀</div>
              <h3>What Drives Me</h3>
              <p>
                I'm passionate about creating technology that makes a difference. Whether it's:
              </p>
              <ul>
                <li><strong>Building Scalable Systems:</strong> Designing architectures that can handle growth</li>
                <li><strong>Solving Real Problems:</strong> Creating solutions that address genuine user needs</li>
                <li><strong>Learning New Technologies:</strong> Exploring emerging tools and frameworks</li>
                <li><strong>Sharing Knowledge:</strong> Helping others learn and grow in their journey</li>
              </ul>
            </div>

            <div className="section-card">
              <div className="card-icon">🎓</div>
              <h3>Education</h3>
              <div className="education-info">
                <h4>Sri Lanka Institute of Information Technology (SLIIT)</h4>
                <p className="education-degree">BSc in Information Technology</p>
                <p className="education-specialization">Specializing in Software Engineering</p>
                <p className="education-duration">2022 - Present</p>
                <p className="education-cgpa">CGPA: 3.38</p>
              </div>
            </div>

            <div className="section-card">
              <div className="card-icon">🌟</div>
              <h3>Beyond Code</h3>
              <p>
                When I'm not coding, I enjoy:
              </p>
              <ul>
                <li>Exploring new technologies and frameworks</li>
                <li>Reading tech blogs and documentation</li>
                <li>Contributing to open-source projects</li>
                <li>Staying updated with industry trends</li>
                <li>Problem-solving on coding platforms</li>
              </ul>
            </div>

            <div className="section-card highlight-card">
              <div className="card-icon">💡</div>
              <h3>Fun Facts</h3>
              <ul className="fun-facts">
                <li>🍃 I can debug Spring Boot applications in my sleep</li>
                <li>🐳 Docker is my best friend for consistent deployments</li>
                <li>☕ Powered by coffee and clean code</li>
                <li>📚 Always reading documentation (yes, really!)</li>
                <li>🎯 I practice SOLID principles religiously</li>
              </ul>
            </div>
          </div>

          <div className="cta-section">
            <h3>Let's Build Something Together!</h3>
            <p>
              I'm always interested in hearing about new opportunities, collaborations, 
              or just having a conversation about technology.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="btn btn-primary">Get In Touch</a>
              <a href="/resume.pdf" download className="btn btn-secondary">Download Resume</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;