import BlogFeed from '../components/BlogFeed'

function Home() {
  return (
    <section className="page-container" aria-label="Home blog view">
      <BlogFeed sidebarPosition="right" />
    </section>
  )
}

export default Home
