import { useState } from 'react'

function BlogPostCard({ post }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="card post-card">
      <img
        src={post.image}
        alt={post.imageAlt}
        className="post-banner"
        loading="lazy"
      />
      <div className="card-body">
        <h2 className="post-title">{post.title}</h2>
        <p className="post-subtitle">{post.subtitle}</p>
        <p className="post-excerpt">
          {post.excerpt}
          {expanded && ` ${post.fullContent}`}
        </p>
        <div className="post-footer">
          <button
            type="button"
            className="btn-read-more"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'SHOW LESS «' : 'READ MORE »'}
          </button>
          <span className="comments-meta">
            Comments <span className="comments-badge">{post.commentsCount}</span>
          </span>
        </div>
      </div>
    </article>
  )
}

export default BlogPostCard
