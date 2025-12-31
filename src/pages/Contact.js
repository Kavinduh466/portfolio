import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, open email client
    const mailtoLink = `mailto:kavinduh466@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="page-header">
          <h1 className="page-title">Get In Touch</h1>
          <p className="page-subtitle">
            I'm currently looking for new opportunities. Whether you have a question 
            or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info-section">
            <h2>Contact Information</h2>
            <p className="info-intro">
              Feel free to reach out through any of these channels. I'm always 
              open to discussing new projects, opportunities, or just having a 
              conversation about technology.
            </p>

            <div className="contact-cards">
              <div className="contact-card">
                <div className="card-icon">📧</div>
                <h3>Email</h3>
                <a href="mailto:kavinduh466@gmail.com">kavinduh466@gmail.com</a>
                <p>Best way to reach me</p>
              </div>

              <div className="contact-card">
                <div className="card-icon">📞</div>
                <h3>Phone</h3>
                <a href="tel:+94769938401">+94 76 993 8401</a>
                <p>Available Mon-Fri, 9AM-6PM</p>
              </div>

              <div className="contact-card">
                <div className="card-icon">📍</div>
                <h3>Location</h3>
                <p className="location">Colombo, Sri Lanka</p>
                <p>Open to remote opportunities</p>
              </div>
            </div>

            <div className="social-links-section">
              <h3>Connect with me</h3>
              <div className="social-links">
                <a 
                  href="https://www.linkedin.com/in/kavindu-herath-a26663309/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link linkedin"
                >
                  <span className="social-icon">💼</span>
                  <div className="social-info">
                    <strong>LinkedIn</strong>
                    <span>Professional network</span>
                  </div>
                </a>

                <a 
                  href="https://github.com/kavinduh466" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link github"
                >
                  <span className="social-icon">💻</span>
                  <div className="social-info">
                    <strong>GitHub</strong>
                    <span>Code repositories</span>
                  </div>
                </a>

                <a 
                  href="https://gitlab.com/kavinduh466" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link gitlab"
                >
                  <span className="social-icon">🦊</span>
                  <div className="social-info">
                    <strong>GitLab</strong>
                    <span>Project portfolio</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="availability-card">
              <div className="availability-icon">✅</div>
              <div className="availability-content">
                <h3>Current Status</h3>
                <p className="status-badge">Open to Opportunities</p>
                <p className="status-description">
                  I'm currently completing my internship at Axiata Digital Labs 
                  and will be available for full-time positions from December 2025.
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <div className="form-container">
              <h2>Send me a message</h2>
              <p>Fill out the form below and I'll get back to you as soon as possible.</p>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Your Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Job Opportunity / Project Inquiry / General Question"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me more about what you'd like to discuss..."
                    rows="6"
                    className="form-textarea"
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  <span className="btn-icon">📧</span>
                  Send Message
                </button>

                <p className="form-note">
                  * This will open your email client. Alternatively, you can email 
                  me directly at <a href="mailto:kavinduh466@gmail.com">kavinduh466@gmail.com</a>
                </p>
              </form>
            </div>

            <div className="quick-contact">
              <h3>Prefer a quick chat?</h3>
              <p>You can also reach me directly via:</p>
              <div className="quick-contact-buttons">
                <a href="mailto:kavinduh466@gmail.com" className="quick-btn email-btn">
                  <span className="btn-icon">📧</span>
                  Email Me
                </a>
                <a href="https://www.linkedin.com/in/kavindu-herath-a26663309/" target="_blank" rel="noopener noreferrer" className="quick-btn linkedin-btn">
                  <span className="btn-icon">💼</span>
                  LinkedIn Message
                </a>
                <a href="tel:+94769938401" className="quick-btn phone-btn">
                  <span className="btn-icon">📞</span>
                  Call Me
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="response-time">
          <div className="response-icon">⚡</div>
          <div className="response-content">
            <h3>Quick Response Time</h3>
            <p>
              I typically respond to emails within 24 hours. For urgent matters, 
              feel free to reach out via phone or LinkedIn message.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;