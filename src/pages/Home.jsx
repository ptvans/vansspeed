import { Link } from 'react-router-dom'
import heroImage from '../images/about/DSC09710-2048x1365.jpg'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1>Van's Speed Shop</h1>
            <h2>Automotive Restoration & Concierge Services</h2>
            <p className="hero-text">
              Expert vintage car restoration and specialized concierge car buying services.
              From classic restorations to finding your dream vehicle anywhere in the country.
            </p>
            <div className="hero-buttons">
              <Link to="/restoration" className="btn">
                View Our Work
              </Link>
              <Link to="/concierge" className="btn btn-secondary">
                Concierge Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section services-preview">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>Vintage Car Restoration</h3>
              <p>
                Professional restoration services for classic and vintage automobiles.
                We bring your automotive dreams back to life with meticulous attention
                to detail and craftsmanship.
              </p>
              <Link to="/restoration" className="learn-more">
                View Portfolio →
              </Link>
            </div>
            <div className="service-card">
              <h3>Concierge Car Buying</h3>
              <p>
                Let us find your perfect vehicle. We locate unique and hard-to-find
                cars throughout the country and facilitate the entire purchase and
                delivery process.
              </p>
              <Link to="/concierge" className="learn-more">
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>
              Whether you need restoration work or help finding your dream car,
              we're here to make it happen.
            </p>
            <Link to="/concierge" className="btn">
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
