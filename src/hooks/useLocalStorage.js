// src/hooks/useLocalStorage.js
import { useState, useEffect } from 'react';

/**
 * Custom hook to sync state with localStorage.
 * * @param {string} key - The key under which the data is stored in localStorage.
 * @param {any} initialValue - The initial state value if nothing is found in localStorage.
 * @returns {[any, Function]} - The current state and a function to update it.
 */
function useLocalStorage(key, initialValue) {
  
  // 1. Initialize State with localStorage value
  const [value, setValue] = useState(() => {
    try {
      // Get stored value by key
      const item = window.localStorage.getItem(key);
      
      // If found, parse and return it; otherwise, use the initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // If parsing or accessing localStorage fails (e.g., in incognito mode)
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // 2. useEffect to update localStorage whenever the state (value) changes
  useEffect(() => {
    try {
      // Convert the state value to a string and store it
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error);
    }
  }, [key, value]); // Dependencies: Re-run when key or value changes

  // 3. Return the state and the setter function (just like useState)
  return [value, setValue];
}

export default useLocalStorage;