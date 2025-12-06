// src/components/TaskCard.jsx
import React, { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import TaskModal from './TaskModal';

function TaskCard({ task }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Make the card draggable
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: 10,
  } : undefined;

  const priorityColor = task.priority === 'High' ? 'bg-red-200 text-red-800' :
                        task.priority === 'Medium' ? 'bg-yellow-200 text-yellow-800' :
                        'bg-green-200 text-green-800';

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        className="p-4 bg-white rounded-lg shadow-md mb-4 cursor-grab hover:shadow-lg transition duration-200"
        onClick={() => setIsModalOpen(true)}
      >
        <h3 className="font-semibold text-gray-900 mb-2">{task.title}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{task.description}</p>
        <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${priorityColor}`}>
          {task.priority}
        </span>
      </div>

      {isModalOpen && (
        <TaskModal task={task} onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
}

export default TaskCard;