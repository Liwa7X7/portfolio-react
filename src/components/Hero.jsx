import React from 'react'

const Hero = () => {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-avatar-wrap">
        <div className="hero-avatar-ring" />
        <div className="hero-avatar-inner">
          {/* Use initials as placeholder. Replace with img tag for real photo. */}
          LM
        </div>
      </div>
      <div className="card" style={{ textAlign: 'center', maxWidth: 640 }}>
<p class="section-kicker">
  <span class="typing-loop">Full-Stack & Mobile Developer</span>
</p>
        <h1 className="hero-name">Liwa Mokni</h1>
        <p className="hero-summary">
          I build cross-platform mobile and web applications, AI-powered systems, and IoT solutions
          with modern, user-friendly interfaces. From driver vigilance monitoring to AI-enhanced
          calorie tracking, I enjoy turning complex ideas into polished digital products.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => handleScrollTo('projects')}
          >
            View My Work
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => handleScrollTo('contact')}
          >
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
