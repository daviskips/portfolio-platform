import React, { useState } from 'react';
import AddProjectForm from './components/AddProjectForm';
import ProjectList from './components/ProjectList';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const initialProjects = [
    { id: 1, title: 'Project 1', description: 'Description of the project' },
    { id: 2, title: 'Project 2', description: 'Description of the project' },
    { id: 3, title: 'Project 3', description: 'Description of the project' },
  ];

  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddProject = (newProject) => {
    setProjects([newProject, ...projects]);
  };

  const filteredProjects = projects.filter((project) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      project.title.toLowerCase().includes(searchLower) ||
      project.description.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Personal Project Showcase App</h1>
      </header>

      <main>
        <AddProjectForm onAddProject={handleAddProject} />

        <section className="showcase-section">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <ProjectList projects={filteredProjects} />
        </section>
      </main>
    </div>
  );
}

export default App;