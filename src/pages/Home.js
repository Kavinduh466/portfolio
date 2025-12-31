import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const [text, setText] = useState('');
  const fullText = 'Full Stack Software Engineer';
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      setTimeout(() => {
        setText(text + fullText[index]);
        setIndex(index + 1);
      }, 100);
    }
  }, [index]);

  return (
    <div className="home">
      <div className="home-content">
        <div className="hero-section">
          <div className="greeting">
            <span className="wave">👋</span>
            <h1>Hi, I'm <span className="name-highlight">Kavindu Herath</span></h1>
          </div>
          
          <h2 className="role-title">
            <span className="typing-text">{text}</span>
            <span className="cursor">|</span>
          </h2>

          <p className="hero-description">
            Fourth-year Software Engineering undergraduate with <strong>1+ year experience</strong> at 
            <strong> Axiata Digital Labs</strong>. Specialized in building <strong>microservices architectures</strong>, 
            RESTful APIs, and scalable backend systems using <strong>Spring Boot, FastAPI, and .NET Core</strong>.
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">1+</span>
              <span className="stat-label">Year Experience</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">6+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Technologies</span>
            </div>
          </div>

          <div className="cta-buttons">
            <Link to="/projects" className="btn btn-primary">
              <span className="btn-icon">💼</span>
              View Projects
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              <span className="btn-icon">📧</span>
              Contact Me
            </Link>
            <a href="/resume.pdf" download className="btn btn-outline">
              <span className="btn-icon">📄</span>
              Download Resume
            </a>
          </div>

          <div className="tech-highlights">
            <h3>Core Technologies</h3>
            <div className="tech-grid">
              <div className="tech-item">
                <span className="tech-icon">🍃</span>
                <span>Spring Boot</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">⚡</span>
                <span>FastAPI</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">💠</span>
                <span>.NET Core</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">⚛️</span>
                <span>React</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">🐳</span>
                <span>Docker</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">🏗️</span>
                <span>Microservices</span>
              </div>
            </div>
          </div>

          <div className="quick-links">
            <a href="https://www.linkedin.com/in/kavindu-herath-a26663309/" target="_blank" rel="noopener noreferrer" className="social-link">
              <span className="social-icon">💼</span> LinkedIn
            </a>
            <a href="https://github.com/kavinduh" target="_blank" rel="noopener noreferrer" className="social-link">
              <span className="social-icon">💻</span> GitHub
            </a>
            <a href="https://gitlab.com/dashboard/projects/personal" target="_blank" rel="noopener noreferrer" className="social-link">
              <span className="social-icon">🦊</span> GitLab
            </a>
            <a href="mailto:kavinduh466@gmail.com" className="social-link">
              <span className="social-icon">📧</span> Email
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="code-window">
            <div className="window-header">
              <div className="window-buttons">
                <span className="btn-close"></span>
                <span className="btn-minimize"></span>
                <span className="btn-maximize"></span>
              </div>
              <span className="window-title">KavindHerath.java</span>
            </div>
            <div className="code-content">
              <pre>
{`public class KavinduHerath {
    
    private String role = "Software Engineer";
    private String company = "Axiata Digital Labs";
    private int experience = 1; // years
    
    public String[] skills = {
        "Spring Boot", "FastAPI", ".NET Core",
        "Microservices", "Docker", "PostgreSQL"
    };
    
    public void buildSolutions() {
        while(passionate) {
            learnNewTech();
            writeCleanCode();
            deliverValue();
        }
    }
}`}
              </pre>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <div className="scroll-arrow">↓</div>
      </div>
    </div>
  );
}

export default Home;