import React from 'react'

const Navbar = () => {
  const scrollToId = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="nav-logo">
          <span className="nav-logo-dot" />
          <span>Liwa.dev</span>
        </div>
        <nav className="nav-links">
          {['home', 'about', 'projects', 'experience', 'skills', 'contact'].map((id) => (
            <button
              key={id}
              className="nav-link"
              type="button"
              onClick={() => scrollToId(id)}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
