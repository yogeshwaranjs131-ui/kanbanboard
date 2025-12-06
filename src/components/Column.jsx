// src/components/Column.jsx
import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from './TaskCard';

function Column({ id, title, tasks }) {
  // Make the column a drop target
  const { setNodeRef, isOver } = useDroppable({
    id: id,
  });

  const columnBg = isOver ? 'bg-blue-50' : 'bg-gray-200';

  return (
    <div 
      ref={setNodeRef} 
      className={`p-4 rounded-xl ${columnBg} shadow-inner min-h-[500px]`}
    >
      <h2 className="text-xl font-bold text-gray-700 mb-4 border-b pb-2">
        {title} ({tasks.length})
      </h2>
      
      {/* SortableContext is technically for reordering within the column, but DndContext 
          can handle the simple task-to-column move here without it. We use it 
          for future-proofing and better drop handling. */}
      <SortableContext items={tasks.map(task => task.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-4">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}

export default Column;