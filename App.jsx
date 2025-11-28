import React, { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  const addTask = () => {
    if (!input.trim()) return
    setTasks([...tasks, { text: input.trim(), done: false }])
    setInput('')
  }

  const toggleTask = (index) => {
    const updated = tasks.map((task, i) =>
      i === index ? { ...task, done: !task.done } : task
    )
    setTasks(updated)
  }

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index)
    setTasks(updated)
  }

  return (
    <div className="app-container">
      <h1 className="title">To-Do Manager</h1>
      <div className="input-section">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a task..."
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul className="task-list">
        {tasks.map((task, index) => (
          <li key={index} className="task">
            <span
              onClick={() => toggleTask(index)}
              className={task.done ? 'done' : ''}
            >
              {task.text}
            </span>
            <button onClick={() => deleteTask(index)} className="delete-btn">
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
