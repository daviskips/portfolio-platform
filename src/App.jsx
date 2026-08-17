import React, { useState } from 'react';

// Card Component
function ProjectCard(props) {
  return (
    <div style={{ border: '1px solid black', margin: '10px 0', padding: '10px' }}>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <div style={{ border: '1px solid black', width: '30px', height: '30px', textAlign: 'center' }}>
          X
        </div>
        <h3>{props.title}</h3>
      </div>
      <p>{props.description}</p>
    </div>
  );
}

// Main App Component
export default function App() {
  // State variables
  const [titleInput, setTitleInput] = useState('');
  const [descInput, setDescInput] = useState('');
  const [search, setSearch] = useState('');

  const [projectsList, setProjectsList] = useState([
    { id: 1, title: 'Project 1', description: 'Description of the project' },
    { id: 2, title: 'Project 2', description: 'Description of the project' },
    { id: 3, title: 'Project 3', description: 'Description of the project' }
  ]);

  // Function to add new item
  function handleAdd(e) {
    e.preventDefault();
    
    if (titleInput === '' || descInput === '') {
      alert('Fill all inputs!');
      return;
    }

    const newObj = {
      id: Math.random(),
      title: titleInput,
      description: descInput
    };

    setProjectsList([...projectsList, newObj]);
    setTitleInput('');
    setDescInput('');
  }

  // Filter items based on search input
  const filtered = projectsList.filter(function(item) {
    return item.title.toLowerCase().includes(search.toLowerCase()) || 
           item.description.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px' }}>
      <h2>Personal Project Showcase App</h2>

      {/* Add Form */}
      <div style={{ border: '1px solid gray', padding: '15px', marginBottom: '20px' }}>
        <h3>Add Project</h3>
        <form onSubmit={handleAdd}>
          <div>
            <label>Title</label>
            <br />
            <input 
              type="text" 
              value={titleInput} 
              onChange={function(e) { setTitleInput(e.target.value); }} 
            />
          </div>
          <br />
          <div>
            <label>Description</label>
            <br />
            <textarea 
              value={descInput} 
              onChange={function(e) { setDescInput(e.target.value); }} 
            />
          </div>
          <br />
          <button type="submit">Add</button>
        </form>
      </div>

      {/* Search and List */}
      <div style={{ border: '1px solid gray', padding: '15px' }}>
        <input 
          type="text" 
          placeholder="Search Projects" 
          value={search} 
          onChange={function(e) { setSearch(e.target.value); }} 
        />
        <br /><br />

        <div>
          {filtered.map(function(item) {
            return (
              <ProjectCard 
                key={item.id} 
                title={item.title} 
                description={item.description} 
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}