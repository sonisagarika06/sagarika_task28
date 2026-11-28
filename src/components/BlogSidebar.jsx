import { POPULAR_POSTS, PROFILE_INFO, TAGS } from '../data/blogData'

function BlogSidebar({ activeTag, onSelectTag }) {
  return (
    <aside className="blog-sidebar" aria-label="Blog sidebar">
      <section className="card profile-card">
        <img
          src={PROFILE_INFO.image}
          alt="Minimalist desk illustration"
          className="profile-image"
        />
        <div className="card-body">
          <h2 className="sidebar-heading">{PROFILE_INFO.name}</h2>
          <p className="sidebar-text">{PROFILE_INFO.bio}</p>
        </div>
      </section>

      <section className="card sidebar-card">
        <div className="sidebar-card-header">
          <h2 className="sidebar-heading">Popular Posts</h2>
        </div>
        <ul className="popular-list">
          {POPULAR_POSTS.map((item) => (
            <li key={item.id} className="popular-item">
              <span
                className="popular-thumb"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <div>
                <p className="popular-title">{item.title}</p>
                <p className="popular-subtitle">{item.subtitle}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="card sidebar-card">
        <div className="sidebar-card-header">
          <h2 className="sidebar-heading">Tags</h2>
        </div>
        <div className="tags-wrap">
          {TAGS.map((tag) => {
            const isSelected = activeTag === tag
            return (
              <button
                key={tag}
                type="button"
                className={`tag-chip ${isSelected ? 'tag-chip-active' : ''}`}
                onClick={() => onSelectTag(isSelected ? null : tag)}
              >
                {tag}
              </button>
            )
          })}
        </div>
      </section>
    </aside>
  )
}

export default BlogSidebar
