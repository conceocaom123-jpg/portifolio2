import React from 'react';

function ProjectCard({ project }) {
  return (
    <div className="card">
      <div className="thumb">
        <img 
          src={project.image} 
          alt={project.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://placehold.co/600x400/0f172a/38bdf8?text=${encodeURIComponent(project.title)}`;
          }}
        />
      </div>
      <div className="card-info">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <a 
          href={project.githubUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-outline"
        >
          <i className="fab fa-github"></i> GitHub
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;