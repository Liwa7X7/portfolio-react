import React from 'react'

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="section-header">
        <p className="section-kicker">Experience</p>
        <h2 className="section-title">Professional Journey</h2>
      </div>

      <div className="card">
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-range">2025 – Present</div>
            <div className="timeline-title">Independent Mobile Developer — FitCalorie</div>
            <ul className="timeline-points">
              <li>
                Developed a cross-platform mobile application with AI-based calorie tracking and
                personalized nutrition recommendations.
              </li>
              <li>Implemented a clean, intuitive UI for daily tracking and insights.</li>
            </ul>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-range">2024 – 2025</div>
            <div className="timeline-title">
              IoT &amp; Computer Vision Developer — Graduation Project
            </div>
            <ul className="timeline-points">
              <li>
                Built a driver vigilance monitoring system using Python, OpenCV, and AI models
                connected to IoT hardware (Arduino/Raspberry Pi).
              </li>
              <li>
                Implemented real-time drowsiness, eye-blink, and alert detection to improve road
                safety.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
