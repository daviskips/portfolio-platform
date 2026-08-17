import React from 'react';

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="card-header">
        <div className="icon-placeholder">
          ✕
        </div>
        <h3>{project.title}</h3>
      </div>
      <p className="description">{project.description}</p>
    </div>
  );
}

export default ProjectCard;