import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Restoration from './pages/Restoration'
import ProjectDetail from './pages/ProjectDetail'
import Concierge from './pages/Concierge'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/restoration" element={<Restoration />} />
            <Route path="/restoration/:slug" element={<ProjectDetail />} />
            <Route path="/concierge" element={<Concierge />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
