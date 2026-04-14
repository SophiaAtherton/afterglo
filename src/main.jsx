import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Flag that JS is running so CSS can hide beams until we animate them.
try { document.documentElement.classList.add('has-js'); } catch (e) {}

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root');

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
