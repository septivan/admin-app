import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import CssBaseline from '@mui/material/CssBaseline'
import App from './App'
import { AdminProvider } from './contexts/adminContext'

import './styles.css'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CssBaseline />
    <BrowserRouter>
      <AdminProvider>
        <Routes>
          <Route path="/*" element={<App />} />
        </Routes>
      </AdminProvider>
    </BrowserRouter>
  </React.StrictMode>
)
