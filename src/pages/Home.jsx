import '../styles/Home.css'

const Home = ({ onBookClick }) => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Aja's Home Buddy</h1>
          <p className="hero-subtitle">Professional Maid Services for Your Home</p>
          <p className="hero-description">
            We provide reliable, professional cleaning and home care services 
            to make your life easier. Trust us with your home, and we'll make it shine.
          </p>
          <button className="hero-book-btn" onClick={onBookClick}>
            Book Now
          </button>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Professional Service</h3>
              <p>Experienced and trained staff dedicated to providing the best service</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🕐</div>
              <h3>Flexible Scheduling</h3>
              <p>Book at your convenience with flexible time slots</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Trusted & Insured</h3>
              <p>Fully insured and background-checked professionals</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💯</div>
              <h3>100% Satisfaction</h3>
              <p>We guarantee your satisfaction or we'll make it right</p>
            </div>
          </div>
        </div>
      </section>

      <section className="services-preview-section">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="services-preview-grid">
            <div className="service-preview-card">
              <span className="service-icon">🍳</span>
              <h3>Cooking</h3>
            </div>
            <div className="service-preview-card">
              <span className="service-icon">🧹</span>
              <h3>Cleaning</h3>
            </div>
            <div className="service-preview-card">
              <span className="service-icon">👕</span>
              <h3>Washing</h3>
            </div>
            <div className="service-preview-card">
              <span className="service-icon">🚗</span>
              <h3>Car Washing</h3>
            </div>
            <div className="service-preview-card">
              <span className="service-icon">🐾</span>
              <h3>Pet Caring</h3>
            </div>
            <div className="service-preview-card">
              <span className="service-icon">👶</span>
              <h3>Baby Care</h3>
            </div>
          </div>
          <div className="services-cta">
            <button className="cta-btn" onClick={onBookClick}>
              Book Your Service
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

