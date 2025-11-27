import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  // Récupérer toutes les tâches au chargement
  useEffect(() => {
    fetchTasks(); 
  }, []);

  const fetchTasks = async () => {
    const response = await axios.get('http://localhost:5002/tasks');
    setTasks(response.data);
  };

  // Ajouter une tâche
  const handleAddTask = async () => {
    if (!newTask.trim()) return;
    const response = await axios.post('http://localhost:5002/tasks', { title: newTask });
    setTasks([...tasks, response.data]);
    setNewTask('');
  };

  // Supprimer une tâche
  const handleDeleteTask = async (id) => {
    await axios.delete(`http://localhost:5002/tasks/${id}`);
    setTasks(tasks.filter(task => task._id !== id));
  };

  // Marquer comme terminée / non terminée
  const toggleComplete = async (id) => {
    const response = await axios.put(`http://localhost:5000/tasks/${id}`);
    setTasks(tasks.map(task => (task._id === id ? response.data : task)));
  };

  return (
    <div style={{ maxWidth: '500px', margin: 'auto', padding: '20px', fontFamily: 'Arial' }}>
      <h1>To-Do List</h1>

      <div style={{ display: 'flex', marginBottom: '20px' }}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Ajouter une tâche"
          style={{ flex: 1, padding: '10px' }}
        />
        <button onClick={handleAddTask} style={{ marginLeft: '10px', padding: '10px' }}>
          Ajouter
        </button>
      </div>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {tasks.map(task => (
          <li key={task._id} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
            <span
              onClick={() => toggleComplete(task._id)}
              style={{
                textDecoration: task.completed ? 'line-through' : 'none',
                flex: 1,
                cursor: 'pointer'
              }}
            >
              {task.title}
            </span>
            <button
              onClick={() => handleDeleteTask(task._id)}
              style={{ marginLeft: '10px' }}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
