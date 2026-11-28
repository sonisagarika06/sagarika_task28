import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

function Layout({ user, onLogin, onSignup, onLogout }) {
  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={onLogout} />
      <main className="main-content">
        <Outlet context={{ user, onLogin, onSignup, onLogout }} />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
