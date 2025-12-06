import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Import the TailwindCSS styles
import App from './App'; // Import the main App component

// 1. Find the root element in the public/index.html file
const rootElement = document.getElementById('root');

if (rootElement) {
    // 2. Create the React 18+ root instance
    ReactDOM.createRoot(rootElement).render(
        // React.StrictMode runs extra checks and warnings for development
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
} else {
    // Handle the case where the root element is not found (for robustness)
    console.error("Could not find root element with ID 'root' in the document.");
}