import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-copy">
          © 2026 My Blog. Built with React Router DOM.
        </p>
        <div className="footer-actions">
          <Link to="/dashboard" className="footer-btn">
            Go to Dashboard
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
