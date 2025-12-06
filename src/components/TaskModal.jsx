// src/components/TaskModal.jsx
import React, { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';

const statusOptions = ['todo', 'in-progress', 'done'];
const priorityOptions = ['Low', 'Medium', 'High'];

function TaskModal({ task, onClose }) {
  const { updateTask, deleteTask } = useTasks();
  
  // Local state to manage editable task fields
  const [editedTask, setEditedTask] = useState(task);

  // Sync internal state if the task prop changes (though unlikely in this flow)
  useEffect(() => {
    setEditedTask(task);
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedTask(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Send only the necessary fields to the context update function
    const { title, description, priority, status } = editedTask;
    updateTask(editedTask.id, { title, description, priority, status });
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete the task: "${task.title}"?`)) {
      deleteTask(task.id);
      onClose();
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'done':
        return 'bg-green-100 border-green-400 text-green-700';
      case 'in-progress':
        return 'bg-yellow-100 border-yellow-400 text-yellow-700';
      case 'todo':
      default:
        return 'bg-blue-100 border-blue-400 text-blue-700';
    }
  };

  return (
    // Backdrop
    <div 
      className="fixed inset-0 z-50 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Modal Content */}
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto transform transition-all duration-300 scale-100"
        onClick={e => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <div className="p-6">
          
          {/* Header and Title */}
          <div className="flex justify-between items-start border-b pb-3 mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Task Details</h2>
            <button 
              onClick={onClose} 
              className="text-gray-500 hover:text-gray-800 transition-colors p-1"
              aria-label="Close"
            >
              &times;
            </button>
          </div>

          {/* Title (Editable) */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={editedTask.title}
              onChange={handleChange}
              className="w-full text-xl font-semibold border-b border-gray-300 focus:border-blue-500 outline-none p-1 transition"
            />
          </div>

          {/* Description (Editable) */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              name="description"
              value={editedTask.description}
              onChange={handleChange}
              rows="4"
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>
          
          {/* Status and Priority Controls */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            
            {/* Status (Editable) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                name="status"
                value={editedTask.status}
                onChange={handleChange}
                className={`w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition ${getStatusColor(editedTask.status)}`}
              >
                {statusOptions.map(status => (
                  <option key={status} value={status}>
                    {status.toUpperCase().replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority (Editable) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select
                name="priority"
                value={editedTask.priority}
                onChange={handleChange}
                className="w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
              >
                {priorityOptions.map(priority => (
                  <option key={priority} value={priority}>{priority}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between pt-4 border-t">
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition duration-150 shadow-md"
            >
              Delete Task
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-150 shadow-md"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskModal;