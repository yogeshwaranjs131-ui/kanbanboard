// src/App.jsx
import React, { useState } from 'react';
import { DndContext, closestCorners } from '@dnd-kit/core';
import { TaskProvider, useTasks } from './context/TaskContext';
import Header from './components/Header';
import Column from './components/Column';
import TaskForm from './components/TaskForm';

const columnIds = ['todo', 'in-progress', 'done'];

function AppContent() {
  const { tasks, moveTask } = useTasks();

  // DND-KIT Handler
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!active || !over || active.id === over.id) return;

    const taskId = active.id;
    let newStatus = over.id; // Initial assumption: over is a column ID

    // Check if the drop target is a column OR a task card
    if (!columnIds.includes(newStatus)) {
      // If dropped on a task card, infer the column from the task
      const targetColumn = columnIds.find(colId => 
        tasks[colId].some(task => task.id === newStatus)
      );
      if (targetColumn) {
        newStatus = targetColumn;
      }
    }

    // Ensure the drop target is a valid column
    if (columnIds.includes(newStatus)) {
      moveTask(taskId, newStatus);
    }
  };

  return (
    // Main container with new background color
    <div className="min-h-screen bg-gray-50"> 
      <Header /> {/* Styled Navbar */}

      <div className="p-8 max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-6 text-center">
          Kanban Board 🚀
        </h1>
        
        <TaskForm /> {/* Form for adding new tasks */}

        <DndContext 
          onDragEnd={handleDragEnd} 
          collisionDetection={closestCorners}
        >
          {/* Column Grid Layout */}
          <div className="grid md:grid-cols-3 gap-6">
            {columnIds.map((columnId) => (
              <Column
                key={columnId}
                id={columnId}
                title={columnId.replace('-', ' ').toUpperCase()}
                tasks={tasks[columnId]}
              />
            ))}
          </div>
        </DndContext>
      </div>
    </div>
  );
}

// Main App function that provides the TaskContext
function App() {
  return (
    // All content must be wrapped in the TaskProvider for state access
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}

// 🛑 THIS IS THE CRITICAL LINE to fix the "No matching export" error 🛑
export default App;