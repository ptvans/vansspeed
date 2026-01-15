import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import './Restoration.css'

function Restoration() {
  return (
    <div className="restoration">
      <section className="page-header">
        <div className="container">
          <h1>Vintage Car Restoration</h1>
          <p className="page-subtitle">
            Expert restoration services bringing classic automobiles back to their former glory
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="projects-grid">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/restoration/${project.slug}`}
                className="project-card"
              >
                <div className="project-image">
                  <img src={project.imageUrl} alt={project.title} />
                  <span className={`project-badge ${project.category.toLowerCase().replace(' ', '-')}`}>
                    {project.category}
                  </span>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p className="project-specs">{project.specs}</p>
                  {project.mileage !== "N/A" && (
                    <p className="project-mileage">Mileage: {project.mileage}</p>
                  )}
                  {project.price !== "N/A" && (
                    <p className="project-price">{project.price}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Restoration
