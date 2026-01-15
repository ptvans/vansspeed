import { Link, useLocation } from 'react-router-dom'
import './Header.css'

function Header() {
  const location = useLocation()

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="logo">
            <h1>Van's Speed Shop</h1>
          </Link>
          <ul className="nav-links">
            <li>
              <Link
                to="/"
                className={location.pathname === '/' ? 'active' : ''}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/restoration"
                className={location.pathname === '/restoration' ? 'active' : ''}
              >
                Restoration
              </Link>
            </li>
            <li>
              <Link
                to="/concierge"
                className={location.pathname === '/concierge' ? 'active' : ''}
              >
                Concierge Service
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
