import '../styles/Blog.css'

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: '10 Tips for Maintaining a Clean Home',
      excerpt: 'Discover simple and effective tips to keep your home clean and organized every day.',
      date: 'January 15, 2024',
      category: 'Cleaning Tips'
    },
    {
      id: 2,
      title: 'The Benefits of Professional Maid Services',
      excerpt: 'Learn why hiring professional cleaning services can save you time and improve your quality of life.',
      date: 'January 10, 2024',
      category: 'Services'
    },
    {
      id: 3,
      title: 'How to Prepare Your Home for Cleaning Service',
      excerpt: 'A helpful guide on how to prepare your home before our cleaning team arrives.',
      date: 'January 5, 2024',
      category: 'Guide'
    },
    {
      id: 4,
      title: 'Eco-Friendly Cleaning Solutions',
      excerpt: 'Explore environmentally friendly cleaning methods that are safe for your family and pets.',
      date: 'December 28, 2023',
      category: 'Eco-Friendly'
    }
  ]

  return (
    <div className="blog-page">
      <div className="blog-hero">
        <h1>Our Blog</h1>
        <p>Tips, guides, and insights about home care and cleaning</p>
      </div>

      <div className="container">
        <div className="blog-grid">
          {blogPosts.map(post => (
            <article key={post.id} className="blog-card">
              <div className="blog-category">{post.category}</div>
              <h2>{post.title}</h2>
              <p className="blog-excerpt">{post.excerpt}</p>
              <div className="blog-meta">
                <span className="blog-date">{post.date}</span>
                <a href="#" className="read-more">Read More →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Blog

