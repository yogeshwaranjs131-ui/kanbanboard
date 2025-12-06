// src/components/TaskForm.jsx
import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';

const initialFormState = {
  title: '',
  description: '',
  priority: 'Medium', // Default priority
};

const priorityOptions = ['Low', 'Medium', 'High'];

function TaskForm() {
  const { addTask } = useTasks();
  const [formData, setFormData] = useState(initialFormState);
  const [isExpanded, setIsExpanded] = useState(false); // To control visibility/expansion

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.title.trim()) {
      alert('Task title is required.');
      return;
    }

    // Call the context function to add the new task
    addTask(formData.title, formData.description, formData.priority);
    
    // Reset the form and collapse the form view
    setFormData(initialFormState);
    setIsExpanded(false); 
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
      {/* Button to expand the form */}
      {!isExpanded && (
        <button
          onClick={() => setIsExpanded(true)}
          className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-150 flex items-center justify-center space-x-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          <span>Add New Task</span>
        </button>
      )}

      {/* Expanded Form */}
      {isExpanded && (
        <form onSubmit={handleSubmit}>
          <h3 className="text-xl font-bold text-gray-800 mb-4">Create New Task</h3>

          {/* Title Input */}
          <div className="mb-4">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Implement Drag and Drop"
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Description Input */}
          <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description (Optional)
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="Detailed steps for implementation..."
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Priority Select */}
          <div className="mb-6">
            <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
              Priority
            </label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
            >
              {priorityOptions.map(priority => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => {
                setFormData(initialFormState); // Optional: Clear state on cancel
                setIsExpanded(false);
              }}
              className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition duration-150 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition duration-150 shadow-md"
            >
              Create Task
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default TaskForm;