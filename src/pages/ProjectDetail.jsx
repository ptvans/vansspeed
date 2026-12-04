import { useParams, Link } from 'react-router-dom'
import { getProjectBySlug } from '../data/projects'
import { useState } from 'react'
import './ProjectDetail.css'

const specLabels = [
  ['engine', 'Engine'],
  ['transmission', 'Transmission'],
  ['ac', 'A/C'],
  ['color', 'Exterior Color'],
  ['interior', 'Interior']
]

function ProjectDetail() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const [selectedImage, setSelectedImage] = useState(0)

  if (!project) {
    return (
      <div className="project-detail-page">
        <section className="not-found">
          <div className="container">
            <h1>Project Not Found</h1>
            <p>The project you're looking for doesn't exist.</p>
            <Link to="/restoration" className="btn btn-primary">Back to Projects</Link>
          </div>
        </section>
      </div>
    )
  }

  const images = project.images && project.images.length > 0 ? project.images : [project.imageUrl]
  const hasMultipleImages = images.length > 1

  return (
    <div className="project-detail-page">
      <section className="hero-section">
        <div className="hero-image">
          <img src={images[selectedImage]} alt={project.title} />
        </div>
        <div className="hero-caption">
          <span>{project.title}</span>
        </div>
      </section>

      {hasMultipleImages && (
        <div className="thumbnail-strip">
          <div className="container">
            <div className="thumbnails">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  className={`thumbnail ${idx === selectedImage ? 'active' : ''}`}
                  onClick={() => setSelectedImage(idx)}
                >
                  <img src={img} alt={`${project.title} thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <section className="listing-info">
        <div className="container">
          <h1>{project.specs}</h1>
          {project.mileage !== "N/A" && (
            <p className="mileage">{project.mileage}</p>
          )}
          {project.price !== "N/A" && (
            <p className="price">{project.category === 'Sold' ? 'Sold:' : 'Offered for Sale at'} {project.price}</p>
          )}
          <p className="contact">Contact: <a href="mailto:thomhvans@gmail.com">Email Us</a></p>
        </div>
      </section>

      <section className="build-details">
        <div className="container">
          <div className="detail-section">
            <h2>Vehicle History & Description</h2>
            <p>{project.history}</p>
            {project.rustInspection && <p>{project.rustInspection}</p>}
            {project.restorationNote && <p>{project.restorationNote}</p>}
          </div>

          {Object.keys(project.originalSpecs).length > 0 && (
            <div className="detail-section">
              <h2>Specifications</h2>
              <ul className="specs-list">
                {specLabels
                  .filter(([key]) => project.originalSpecs[key])
                  .map(([key, label]) => (
                    <li key={key}><strong>{label}:</strong> {project.originalSpecs[key]}</li>
                  ))}
              </ul>
            </div>
          )}

          {Object.values(project.restorationWork).some(items => items.length > 0) && (
            <div className="detail-section">
              <h2>Restoration Work</h2>

              {project.restorationWork.bodyExterior.length > 0 && (
                <div className="restoration-category">
                  <h4>Body & Exterior</h4>
                  <ul>
                    {project.restorationWork.bodyExterior.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.restorationWork.interior.length > 0 && (
                <div className="restoration-category">
                  <h4>Interior</h4>
                  <ul>
                    {project.restorationWork.interior.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.restorationWork.engineBay.length > 0 && (
                <div className="restoration-category">
                  <h4>Engine Bay</h4>
                  <ul>
                    {project.restorationWork.engineBay.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.restorationWork.engineFuel.length > 0 && (
                <div className="restoration-category">
                  <h4>Engine & Fuel System</h4>
                  <ul>
                    {project.restorationWork.engineFuel.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.restorationWork.chassis.length > 0 && (
                <div className="restoration-category">
                  <h4>Chassis</h4>
                  <ul>
                    {project.restorationWork.chassis.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.restorationWork.maintenance.length > 0 && (
                <div className="restoration-category">
                  <h4>Maintenance</h4>
                  <ul>
                    {project.restorationWork.maintenance.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {project.modifications.length > 0 && (
            <div className="detail-section">
              <h2>Modifications</h2>
              <ul className="modifications-list">
                {project.modifications.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {project.includedParts && (
            <div className="detail-section">
              <h2>Included Parts</h2>
              <ul className="modifications-list">
                {project.includedParts.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {project.needs && (
            <div className="detail-section">
              <h2>Needs</h2>
              <ul className="modifications-list">
                {project.needs.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="back-link-section">
            <Link to="/restoration" className="back-link">&larr; Back to All Projects</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProjectDetail
