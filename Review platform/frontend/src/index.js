// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App'; // This imports the Auth-aware App wrapper

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);