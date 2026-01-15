import './Concierge.css'

function Concierge() {
  const services = [
    {
      title: "Nationwide Vehicle Sourcing",
      description: "Access to an extensive network of dealers, private sellers, and auctions across the country. We find vehicles that others can't."
    },
    {
      title: "Expert Negotiation",
      description: "Leveraging years of industry experience to ensure you get the best possible price and terms on your purchase."
    },
    {
      title: "Complete Inspection Services",
      description: "Thorough pre-purchase inspections to verify condition, authenticity, and value before you commit."
    },
    {
      title: "Purchase Facilitation",
      description: "Handle all paperwork, title transfers, and legal documentation to make the process smooth and stress-free."
    },
    {
      title: "Transportation & Delivery",
      description: "Coordinated, insured transport of your vehicle directly to your location, anywhere in the country."
    },
    {
      title: "Post-Purchase Support",
      description: "Ongoing assistance with registration, insurance, and any questions after your vehicle arrives."
    }
  ]

  const process = [
    {
      step: "1",
      title: "Initial Consultation",
      description: "We discuss your needs, preferences, and budget to understand exactly what you're looking for."
    },
    {
      step: "2",
      title: "Vehicle Search",
      description: "Using our network and resources, we locate potential matches throughout the country."
    },
    {
      step: "3",
      title: "Evaluation & Inspection",
      description: "Each candidate is thoroughly inspected and evaluated to ensure it meets your standards."
    },
    {
      step: "4",
      title: "Negotiation & Purchase",
      description: "We negotiate the best deal and handle all purchase documentation on your behalf."
    },
    {
      step: "5",
      title: "Delivery",
      description: "Your vehicle is professionally transported and delivered directly to you."
    }
  ]

  return (
    <div className="concierge">
      <section className="page-header">
        <div className="container">
          <h1>Concierge Car Buying Service</h1>
          <p className="page-subtitle">
            Let us find and deliver your dream vehicle, wherever it may be
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="intro-section">
            <h2>Your Personal Vehicle Acquisition Specialist</h2>
            <p>
              Finding the perfect vehicle shouldn't be stressful. Whether you're searching for a
              rare classic, a specific model with particular features, or simply don't have the
              time to navigate the complex process of buying a car from across the country, our
              concierge service handles everything for you.
            </p>
            <p>
              With extensive industry connections and years of experience, we locate unique and
              hard-to-find vehicles throughout the United States and facilitate the entire
              purchase and delivery process. From the initial search to the moment your vehicle
              arrives at your doorstep, we're with you every step of the way.
            </p>
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <h2 className="section-title">What We Offer</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-item">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="process-timeline">
            {process.map((item, index) => (
              <div key={index} className="process-step">
                <div className="step-number">{item.step}</div>
                <div className="step-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <h2 className="section-title">Why Choose Our Concierge Service?</h2>
          <div className="why-grid">
            <div className="why-item">
              <h3>Save Time</h3>
              <p>
                No more endless searching, phone calls, and travel. We do all the legwork while
                you focus on what matters to you.
              </p>
            </div>
            <div className="why-item">
              <h3>Expert Knowledge</h3>
              <p>
                Benefit from our deep industry expertise, helping you avoid pitfalls and make
                informed decisions.
              </p>
            </div>
            <div className="why-item">
              <h3>Nationwide Reach</h3>
              <p>
                Access vehicles from coast to coast, not just what's available in your local area.
              </p>
            </div>
            <div className="why-item">
              <h3>Peace of Mind</h3>
              <p>
                Professional inspections, secure transactions, and insured transport mean you can
                buy with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Find Your Perfect Vehicle?</h2>
            <p>
              Let's discuss what you're looking for and how we can help make it happen.
              Contact us today to get started.
            </p>
            <button className="btn">Get In Touch</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Concierge
