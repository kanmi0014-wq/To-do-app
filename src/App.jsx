import { useState, useEffect } from 'react';
import './index.css';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('brutalist-tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse tasks");
      }
    }
    return [
      { id: 1, text: 'Destroy the notion of generic aesthetics', completed: true },
      { id: 2, text: 'Submit final design layout', completed: false },
      { id: 3, text: 'Drink more water', completed: false }
    ];
  });

  useEffect(() => {
    localStorage.setItem('brutalist-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const [filter, setFilter] = useState('all');
  const [inputValue, setInputValue] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setTasks([{ id: Date.now(), text: inputValue, completed: false }, ...tasks]);
    setInputValue('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="wrapper">
      <div className="app-container">
        <header className="header">
          <h1>THE LIST.</h1>
          <p>No excuses. Just execution.</p>
        </header>

        <div className="controls">
          <form onSubmit={addTask} className="input-group">
            <input 
              type="text" 
              placeholder="WHAT NEEDS TO BE DONE?" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit">ADD</button>
          </form>

          <div className="filters">
            <button 
              type="button"
              className={filter === 'all' ? 'active' : ''} 
              onClick={() => setFilter('all')}>ALL</button>
            <button 
              type="button"
              className={filter === 'active' ? 'active' : ''} 
              onClick={() => setFilter('active')}>ACTIVE</button>
            <button 
              type="button"
              className={filter === 'completed' ? 'active' : ''} 
              onClick={() => setFilter('completed')}>COMPLETED</button>
          </div>
        </div>

        <ul className="task-list">
          {filteredTasks.length === 0 ? (
            <li className="empty-state">NOTHING MATCHES.</li>
          ) : (
            filteredTasks.map(t => (
              <li key={t.id} className={`task-item ${t.completed ? 'completed' : ''}`}>
                <label className="task-label">
                  <div className="checkbox-wrapper">
                    <input 
                      type="checkbox" 
                      checked={t.completed} 
                      onChange={() => toggleTask(t.id)} 
                    />
                    <span className="custom-box"></span>
                  </div>
                  <span className="task-text">{t.text}</span>
                </label>
                <button 
                  type="button"
                  className="delete-btn" 
                  onClick={() => deleteTask(t.id)}
                  aria-label="Delete task"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
