import React, { useState } from 'react';

function AddProjectForm({ onAddProject }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill in both the title and description.");
      return;
    }

    const newProject = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
    };

    onAddProject(newProject);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="form-container">
      <h2>Add Project</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="projectTitle">Title</label>
          <input 
            id="projectTitle"
            type="text" 
            placeholder="Enter project title"
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
          />
        </div>
        <div className="input-group">
          <label htmlFor="projectDescription">Description</label>
          <textarea 
            id="projectDescription"
            placeholder="Describe your project"
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
          />
        </div>
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddProjectForm;