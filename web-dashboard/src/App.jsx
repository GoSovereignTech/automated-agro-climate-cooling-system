import React, { useState } from 'react'
import Splash from './pages/app/Splash.jsx'
import Dashboard from './pages/app/Dashboard.jsx'

// Top-level view switch. Kept as plain state (no router yet) to match
// the original single-page flow. If/when the Admin Vetting page needs
// its own URL, swap this for react-router-dom without touching the
// page components themselves.
export default function App() {
  const [view, setView] = useState('splash') // 'splash' | 'dashboard'

  if (view === 'splash') {
    return <Splash onEnter={() => setView('dashboard')} />
  }

  return <Dashboard onExit={() => setView('splash')} />
}
