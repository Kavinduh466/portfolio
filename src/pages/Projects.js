import React, { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { projects, projectCategories } from '../data/projects';
import './Projects.css';

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedCategory === 'All' || 
      project.category.includes(selectedCategory);
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tech.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="projects-page">
      <div className="projects-container">
        <div className="page-header">
          <h1 className="page-title">My Projects</h1>
          <p className="page-subtitle">
            A collection of {projects.length} projects showcasing my skills in 
            full-stack development, microservices, and AI integration
          </p>
        </div>

        <div className="projects-controls">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search projects by name, technology, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-buttons">
            {projectCategories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-count">
          <p>Showing <strong>{filteredProjects.length}</strong> project{filteredProjects.length !== 1 ? 's' : ''}</p>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>No projects found</h3>
            <p>Try adjusting your search or filter criteria</p>
            <button 
              className="reset-btn"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}

        <div className="github-cta">
          <h2>Want to see more?</h2>
          <p>Check out my GitHub and GitLab profiles for more projects and contributions</p>
          <div className="github-links">
            <a 
              href="https://github.com/Kavinduh466" 
              target="_blank" 
              rel="noopener noreferrer"
              className="github-link"
            >
              <span className="link-icon">💻</span>
              GitHub Profile
            </a>
            <a 
              href="https://gitlab.com/kavinduh466" 
              target="_blank" 
              rel="noopener noreferrer"
              className="github-link"
            >
              <span className="link-icon">🦊</span>
              GitLab Projects
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;