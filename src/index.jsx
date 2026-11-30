import React from 'react';
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router'
import { Analytics } from '@vercel/analytics/react'
import Routes from './routes'
import './styles/index.css'

createRoot(document.getElementById('root')).render(
  <Router>
    <Routes />
    <Analytics />
  </Router>
);
