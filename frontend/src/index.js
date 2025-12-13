import React from 'react';
import ReactDOM from 'react-dom/client';
import './main.css';
import App from './App';

// Clear authentication on app start to always show login page
localStorage.removeItem('authToken');

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
