import React, { useState } from 'react'

const Todo = () => {
  const [tasks, setTasks] = useState(["coding"]);
  const [inputValue, setInputValue] = useState('');
  const [editingIndex, setEditingIndex] = useState(null); // which task is being edited
  const [editingValue, setEditingValue] = useState('');   // current value while editing

  const addUser = () => {
    if (inputValue.trim() === '') {
      alert("Please enter a task!");
      return;
    }

    if (tasks.includes(inputValue.trim())) {
      alert("already taken");
      return;
    }

    setTasks([...tasks, inputValue.trim()]);
    setInputValue('');
  };

  const deleteTask = (taskToDelete) => {
    setTasks(tasks.filter(task => task !== taskToDelete));
  };

  const startEditing = (index) => {
    setEditingIndex(index);
    setEditingValue(tasks[index]);
  };

  const saveEditing = (index) => {
    if (editingValue.trim() === '') {
      alert("Task cannot be empty!");
      return;
    }

    const updatedTasks = [...tasks];
    updatedTasks[index] = editingValue.trim();
    setTasks(updatedTasks);

    // reset edit state
    setEditingIndex(null);
    setEditingValue('');
  };

  return (
    <div>
      <h2>To-do List</h2>
      <div>
        <input
          placeholder='Enter Todo'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={addUser} disabled={inputValue.trim() === ''}>
          ADD
        </button>
      </div>

      <ul className='tasks-list'>
        {tasks.map((task, index) => (
          <li key={index}>
            {editingIndex === index ? (
              <>
                <input
                  value={editingValue}
                  onChange={(e) => setEditingValue(e.target.value)}
                />
                <button onClick={() => saveEditing(index)}>Save</button>
                <button onClick={() => setEditingIndex(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span>{task}</span>
                <button onClick={() => startEditing(index)}>Edit</button>
                <button onClick={() => deleteTask(task)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
