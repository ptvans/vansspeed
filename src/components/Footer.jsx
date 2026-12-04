import './Footer.css'
import logoOriginal from '../images/logos/logo-original.png'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <img src={logoOriginal} alt="Van's Speed Shop" className="footer-logo" />
            <p>Expert automotive restoration and concierge car buying services</p>
          </div>
          <div className="footer-section">
            <h3>Services</h3>
            <ul>
              <li>Vintage Car Restoration</li>
              <li>Custom Builds</li>
              <li>Concierge Car Buying</li>
              <li>Vehicle Sourcing</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Ready to start your project?</p>
            <p>Get in touch to discuss your needs</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} Helenus Restoration, LLC (DBA Van's Speed Shop). All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
