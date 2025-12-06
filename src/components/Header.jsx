// src/components/Header.jsx
import React from 'react';

function Header() {
  return (
    // Changed to bg-indigo-700 for a dark color and shadow-xl
    <header className="bg-indigo-700 shadow-xl mb-8"> 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <div className="shrink-0 flex items-center">
            {/* Simple App Logo/Icon - Text color changed to indigo-300 */}
            <svg 
              className="h-8 w-8 text-indigo-300" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10l-3-3m3 3l3-3m-3-4h.01M13 7h.01M17 7h.01M17 17h.01" />
            </svg>
            
            {/* App Title - Text color changed to white */}
            <h1 className="ml-3 text-2xl font-extrabold text-white tracking-tight">
              Kanban Task Manager
            </h1>
          </div>

          <div className="hidden sm:block">
            {/* Text color changed to indigo-300 */}
            <p className="text-sm text-indigo-300">Local Persistence Active</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;