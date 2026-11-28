import { useMemo, useState } from 'react'
import { BLOG_POSTS } from '../data/blogData'
import BlogPostCard from './BlogPostCard'
import BlogSidebar from './BlogSidebar'

function BlogFeed({ sidebarPosition = 'right' }) {
  const [activeTag, setActiveTag] = useState(null)

  const filteredPosts = useMemo(() => {
    if (!activeTag) return BLOG_POSTS
    return BLOG_POSTS.filter((post) => post.tags.includes(activeTag))
  }, [activeTag])

  const feedSection = (
    <div className="blog-main">
      {activeTag && (
        <div className="filter-banner">
          <span>
            Showing posts tagged <strong>{activeTag}</strong>
          </span>
          <button
            type="button"
            className="filter-clear-btn"
            onClick={() => setActiveTag(null)}
          >
            Clear filter
          </button>
        </div>
      )}

      {filteredPosts.length > 0 ? (
        filteredPosts.map((post) => <BlogPostCard key={post.id} post={post} />)
      ) : (
        <div className="card empty-filter-card">
          <p>No posts found for tag &ldquo;{activeTag}&rdquo;.</p>
          <button
            type="button"
            className="btn-read-more"
            onClick={() => setActiveTag(null)}
          >
            Show All Posts
          </button>
        </div>
      )}
    </div>
  )

  const sidebarSection = (
    <BlogSidebar activeTag={activeTag} onSelectTag={setActiveTag} />
  )

  return (
    <div
      className={`blog-grid ${
        sidebarPosition === 'left' ? 'blog-grid-sidebar-left' : ''
      }`}
    >
      {sidebarPosition === 'left' ? (
        <>
          {sidebarSection}
          {feedSection}
        </>
      ) : (
        <>
          {feedSection}
          {sidebarSection}
        </>
      )}
    </div>
  )
}

export default BlogFeed
