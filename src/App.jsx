import { useState } from 'react';

const ToDoFunction = () => {
  const [tasks, setTasks] = useState([]); // List of tasks
  const [taskInput, setTaskInput] = useState(''); // Input field state

  // Add Task
  const addTask = () => {
    if (taskInput.trim() !== '') {
      // Use functional updates to ensure you have the latest state
      setTasks(prevTasks => [...prevTasks, { text: taskInput, completed: false }]);
      setTaskInput('');
    } 
  }; // Fixed: Added missing closing brace here

  // Toggle Task Completion
  const toggleTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  // Delete Task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div style={styles.container}>
      <h1>React To-Do List</h1>
      {/* Input Field */}
      <div>
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="Enter a task..."
          style={styles.input}
        />
        <button onClick={addTask} style={styles.addButton}>Add Task</button>
      </div>

      {/* Task List */}
      <ul style={styles.list}>
        {tasks.map((task, index) => (
          <li key={index} style={task.completed ? styles.completedTask : styles.pendingTask}>
            <span onClick={() => toggleTask(index)} style={{ cursor: 'pointer', flexGrow: 1, textAlign: 'left' }}>
              {task.completed ? '✔️ ' : '⭕ '} {task.text}
            </span>
            <button onClick={() => deleteTask(index)} style={styles.deleteButton}>
              🗑️
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif',
    marginTop: '50px',
    maxWidth: '400px',
    margin: '50px auto'
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    width: '200px',
  },
  addButton: {
    marginLeft: '10px',
    padding: '10px',
    fontSize: '16px',
    cursor: 'pointer',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px'
  },
  list: {
    listStyleType: 'none',
    padding: 0,
    marginTop: '20px',
  },
  pendingTask: {
    padding: '10px',
    fontSize: '18px',
    borderBottom: '1px solid #ddd',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  completedTask: {
    padding: '10px',
    fontSize: '18px',
    textDecoration: 'line-through',
    color: 'gray',
    borderBottom: '1px solid #ddd',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deleteButton: {
    background: 'none',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    marginLeft: '10px'
  },
};

export default ToDoFunction;