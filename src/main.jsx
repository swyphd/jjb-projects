import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import Home from './Home.jsx'
import Legal from './Legal.jsx'

// The public site lives at "/"; the internal proposal portal lives at "/portal".
// Team of Rivals' legal pages live at "/rivals/privacy" and "/rivals/terms".
const path = window.location.pathname.replace(/\/+$/, '')
const isPortal = /^\/portal(\/|$)/.test(window.location.pathname)
const legal = { '/rivals/privacy': 'privacy', '/rivals/terms': 'terms' }[path]

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>{isPortal ? <App /> : legal ? <Legal page={legal} /> : <Home />}</React.StrictMode>
)
