import { Link, useOutletContext } from 'react-router-dom'
import BlogFeed from '../components/BlogFeed'
import { BLOG_POSTS, POPULAR_POSTS, TAGS } from '../data/blogData'

function Dashboard() {
  const { user } = useOutletContext()
  const totalComments = BLOG_POSTS.reduce(
    (sum, post) => sum + post.commentsCount,
    0,
  )

  return (
    <section className="page-container" aria-label="Dashboard view">
      <div className="dashboard-banner card">
        <div>
          <h1 className="dashboard-title">
            {user ? `Welcome, ${user.name}` : 'Dashboard'}
          </h1>
          <p className="dashboard-subtitle">
            {user
              ? `Signed in as ${user.email}`
              : 'Overview of your blog articles, popular posts, and tags.'}
          </p>
        </div>
        <div className="dashboard-stats">
          <div className="stat-pill">
            <span className="stat-value">{BLOG_POSTS.length}</span>
            <span className="stat-label">Posts</span>
          </div>
          <div className="stat-pill">
            <span className="stat-value">{POPULAR_POSTS.length}</span>
            <span className="stat-label">Popular</span>
          </div>
          <div className="stat-pill">
            <span className="stat-value">{TAGS.length}</span>
            <span className="stat-label">Tags</span>
          </div>
          <div className="stat-pill">
            <span className="stat-value">{totalComments}</span>
            <span className="stat-label">Comments</span>
          </div>
        </div>
        {!user && (
          <Link to="/login" className="btn-auth">
            Sign in to personalize
          </Link>
        )}
      </div>

      <BlogFeed sidebarPosition="left" />
    </section>
  )
}

export default Dashboard
