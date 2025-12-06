import React, { createContext, useContext } from 'react';
import { v4 as uuidv4 } from 'uuid';
import useLocalStorage from '../hooks/useLocalStorage'; // Import the custom hook

// --- 1. Initial State/Data Structure ---
const initialTasks = {
  'todo': [
    { id: uuidv4(), title: 'Setup Kanban Project', description: 'Initialize React, Vite, Tailwind, and dnd-kit.', priority: 'High', status: 'todo' },
    { id: uuidv4(), title: 'Implement Task Context', description: 'Define Context API structure and state management.', priority: 'Medium', status: 'todo' },
  ],
  'in-progress': [],
  'done': [],
};

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  
  // --- 2. State and Persistence (using useLocalStorage) ---
  // The state will load from localStorage on mount, or use initialTasks if empty.
  // It automatically saves to localStorage on every update.
  const [tasks, setTasks] = useLocalStorage('kanbanTasks', initialTasks);

  // --- 3. Task Management Functions ---
  
  const addTask = (title, description, priority) => {
    const newTask = {
      id: uuidv4(),
      title,
      description,
      priority,
      status: 'todo', // Always start in 'To Do'
    };

    setTasks(prevTasks => ({
      ...prevTasks,
      'todo': [...prevTasks.todo, newTask]
    }));
  };

  const updateTask = (id, newFields) => {
    // Finds and updates a task across all columns
    setTasks(prevTasks => {
      const newTasks = { ...prevTasks };
      
      // Determine if the status is being changed
      const oldStatus = Object.keys(newTasks).find(colId => 
        newTasks[colId].some(task => task.id === id)
      );
      
      const newStatus = newFields.status || oldStatus;

      // If status changed, we need to move the task
      if (oldStatus && newStatus !== oldStatus) {
        moveTask(id, newStatus, newFields); // Use moveTask logic for cross-column updates
        return prevTasks; // return previous state as moveTask will handle setTasks
      }

      // Handle updates within the same column
      for (const columnId in newTasks) {
        newTasks[columnId] = newTasks[columnId].map(task => 
          task.id === id ? { ...task, ...newFields } : task
        );
      }
      return newTasks;
    });
  };

  const deleteTask = (id) => {
    setTasks(prevTasks => {
      const newTasks = { ...prevTasks };
      for (const columnId in newTasks) {
        newTasks[columnId] = newTasks[columnId].filter(task => task.id !== id);
      }
      return newTasks;
    });
  };

  // Drag-and-Drop Handler (Called by App.jsx or internally by updateTask)
  const moveTask = (taskId, newStatus, optionalFields = {}) => {
    setTasks(prevTasks => {
      const newTasks = { ...prevTasks };
      let taskToMove = null;
      let oldStatus = null;

      // Find the task and its original column
      for (const status in newTasks) {
        const index = newTasks[status].findIndex(t => t.id === taskId);
        if (index > -1) {
          taskToMove = newTasks[status][index];
          oldStatus = status;
          newTasks[status] = newTasks[status].filter(t => t.id !== taskId);
          break;
        }
      }

      // Add the task to the new column with updated status and any other fields
      if (taskToMove && newTasks[newStatus]) {
        taskToMove.status = newStatus;
        Object.assign(taskToMove, optionalFields); // Apply updates if provided (e.g., from modal save)
        newTasks[newStatus] = [...newTasks[newStatus], taskToMove];
      }

      return newTasks;
    });
  };

  // --- 4. Context Provider Value ---
  const contextValue = { 
    tasks, 
    addTask, 
    updateTask, 
    deleteTask, 
    moveTask 
  };

  return (
    <TaskContext.Provider value={contextValue}>
      {children}
    </TaskContext.Provider>
  );
};

// --- 5. Custom Hook for easy access (MUST be exported by name) ---
export const useTasks = () => useContext(TaskContext);