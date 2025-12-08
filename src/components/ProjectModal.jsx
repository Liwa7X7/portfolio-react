import React, { useEffect, useState } from 'react'

const ProjectModal = ({ project, onClose }) => {
  const [index, setIndex] = useState(0)

  // Close on ESC
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  if (!project) return null

  const images = project.images || []

  const next = () => {
    setIndex((i) => (i + 1) % images.length)
  }

  const prev = () => {
    setIndex((i) => (i - 1 + images.length) % images.length)
  }

  return (
    <div
      className="project-modal-backdrop"
      onClick={onClose}
    >
      <div
        className="project-modal"
        onClick={(e) => e.stopPropagation()}
      >

        {/* CLOSE BUTTON */}
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* IMAGE SLIDER */}
        <div className="modal-image-wrapper">
          <img
            key={index}
            src={images[index]}
            alt=""
            className="modal-image slide-animation"
          />

          {images.length > 1 && (
            <>
              <button className="modal-nav prev" onClick={prev}>‹</button>
              <button className="modal-nav next" onClick={next}>›</button>
            </>
          )}
        </div>

        {/* TEXT CONTENT */}
        <h2 className="modal-title">{project.title}</h2>
        <p className="modal-desc">{project.description}</p>

        <div className="modal-tech-list">
          {project.tech.map(t => (
            <span key={t} className="modal-tech">{t}</span>
          ))}
        </div>

      </div>
    </div>
  )
}

export default ProjectModal
