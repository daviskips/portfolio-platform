import React from 'react';
import ProjectCard from './ProjectCard';

function ProjectList({ projects }) {
  return (
    <div className="project-list-container">
      {projects.length > 0 ? (
        projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))
      ) : (
        <p className="no-projects">No projects found matching your search.</p>
      )}
    </div>
  );
}

export default ProjectList;