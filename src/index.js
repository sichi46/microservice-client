// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client'; // 👈 Note the import path change!
import App from './App';

// 1. Create a root element
const root = ReactDOM.createRoot(document.getElementById('root'));

// 2. Render your app into the root
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);