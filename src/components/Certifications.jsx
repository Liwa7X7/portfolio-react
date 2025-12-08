import React from 'react'

const Certifications = () => {
  return (
    <section id="certifications" className="section">
      <div className="section-header">
        <p className="section-kicker">Growth</p>
        <h2 className="section-title">Certifications</h2>
      </div>

      <div className="certifications-grid">
        <div className="card cert-card">
          <div className="cert-item">
            <div className="icon-pill">🎓</div>
            <div>
              <div className="cert-title">Microsoft – Preparing for Developer Career</div>
              <div className="edu-range">2024</div>
            </div>
          </div>
        </div>

        <div className="card cert-card">
          <div className="cert-item">
            <div className="icon-pill">🤖</div>
            <div>
              <div className="cert-title">freeCodeCamp – Machine Learning with Python</div>
              <div className="edu-range">2024</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications
