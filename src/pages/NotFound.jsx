import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="auth-page" aria-label="Page not found">
      <div className="auth-card not-found-card">
        <h1 className="auth-heading">404 - Page Not Found</h1>
        <p className="not-found-text">
          The page you requested does not exist.
        </p>
        <Link to="/" className="btn-submit not-found-link">
          Return to Home
        </Link>
      </div>
    </section>
  )
}

export default NotFound
