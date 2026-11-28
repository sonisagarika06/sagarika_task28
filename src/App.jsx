import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import NotFound from './pages/NotFound'
import './App.css'

function App() {
  const [user, setUser] = useState(null)

  function handleLogin({ email }) {
    const derivedName = email.split('@')[0] || 'Member'
    setUser({ name: derivedName, email })
  }

  function handleSignup({ name, email }) {
    setUser({ name: name.trim(), email: email.trim() })
  }

  function handleLogout() {
    setUser(null)
  }

  return (
    <Routes>
      <Route
        element={
          <Layout
            user={user}
            onLogin={handleLogin}
            onSignup={handleSignup}
            onLogout={handleLogout}
          />
        }
      >
        <Route index element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
