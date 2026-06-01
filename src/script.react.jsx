import { useState, useEffect } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  // Load tasks from storage on startup
  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (inputValue.trim()) {
      setTasks([...tasks, { id: Date.now(), text: inputValue, completed: false }]);
      setInputValue('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: darkMode ? '#1a1a2e' : '#f0f2f5',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      transition: 'all 0.3s'
    }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1 style={{ color: darkMode ? '#eee' : '#333', fontSize: '2rem' }}>📝 My Tasks</h1>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            style={{
              background: darkMode ? '#eee' : '#333',
              color: darkMode ? '#333' : '#eee',
              border: 'none',
              borderRadius: '30px',
              padding: '10px 20px',
              fontSize: '1.2rem',
              cursor: 'pointer'
            }}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        {/* Add Task Input */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            placeholder="Write a task..."
            style={{
              flex: 1,
              padding: '15px',
              fontSize: '1rem',
              border: 'none',
              borderRadius: '12px',
              background: darkMode ? '#2a2a3e' : 'white',
              color: darkMode ? '#eee' : '#333',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          />
          <button
            onClick={addTask}
            style={{
              padding: '15px 25px',
              background: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Add ➕
          </button>
        </div>

        {/* Task List */}
        <div style={{ background: darkMode ? '#2a2a3e' : 'white', borderRadius: '16px', padding: '5px 0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          {tasks.length === 0 ? (
            <p style={{ textAlign: 'center', color: darkMode ? '#888' : '#999', padding: '40px' }}>
              ✨ No tasks yet. Add one above!
            </p>
          ) : (
            tasks.map(task => (
              <div key={task.id} style={{ 
                display: 'flex', 
                alignItems: 'center',
                padding: '15px 20px',
                borderBottom: darkMode ? '1px solid #3a3a4e' : '1px solid #eee'
              }}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  style={{ width: '24px', height: '24px', marginRight: '15px', cursor: 'pointer' }}
                />
                <span style={{ 
                  flex: 1,
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: darkMode ? (task.completed ? '#888' : '#eee') : (task.completed ? '#aaa' : '#333'),
                  fontSize: '1.1rem'
                }}>
                  {task.text}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  style={{
                    background: '#ff4757',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {tasks.length > 0 && (
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <button
              onClick={clearCompleted}
              style={{
                background: 'transparent',
                border: 'none',
                color: darkMode ? '#aaa' : '#666',
                fontSize: '0.9rem',
                cursor: 'pointer',
                padding: '10px'
              }}
            >
              Clear completed tasks
            </button>
            <p style={{ color: darkMode ? '#666' : '#999', fontSize: '0.8rem', marginTop: '20px' }}>
              {tasks.filter(t => !t.completed).length} tasks left • {tasks.filter(t => t.completed).length} done
            </p>
          </div>
        )}
      </div>
    </div>
  );
}