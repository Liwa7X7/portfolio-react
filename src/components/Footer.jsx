import React, { useEffect, useRef } from 'react'

const Footer = () => {
  const footerRef = useRef(null)

  useEffect(() => {
    // Fade-up animation on mount
    setTimeout(() => footerRef.current?.classList.add('animate'), 100)
  }, [])

  return (
    <footer ref={footerRef} className="footer animate">
      <div className="footer-inner">
        <div>© {new Date().getFullYear()} Liwa Mokni. All rights reserved.</div>
        <div className="footer-links">
          <a href="#home">Top</a>
          <a href="https://github.com/Liwa7X7" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
