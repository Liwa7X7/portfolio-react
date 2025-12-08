import React, { useEffect, useRef } from 'react'

const Contact = () => {
  const formRef = useRef(null)
  const sideRef = useRef(null)

  useEffect(() => {
    // Trigger fade-up animation on mount
    setTimeout(() => formRef.current?.classList.add('animate'), 100)
    setTimeout(() => sideRef.current?.classList.add('animate'), 200)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('This is a static portfolio. Connect a real backend or email service to handle submissions.')
  }

  const contacts = [
    { icon: '📞', label: 'Phone', value: '+216 22 332 319' },
    { icon: '✉️', label: 'Email', value: 'liwaamoknii@gmail.com' },
    { icon: '🌍', label: 'Location', value: 'Tunis, Nabeul, Kelibia' },
    { icon: '💻', label: 'GitHub', value: 'github.com/Liwa7X7', link: 'https://github.com/Liwa7X7' },
  ]

  return (
    <section id="contact" className="section">
      <div className="section-header">
        <p className="section-kicker">Let&apos;s Talk</p>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Whether you have a project in mind, want to collaborate, or just say hello, feel free to reach out.
        </p>
      </div>

      <div className="card contact-card">
        <div className="contact-layout">
          <form ref={formRef} className="contact-form animate" onSubmit={handleSubmit}>
            <div>
              <div className="field-label">Name</div>
              <input className="field-input" type="text" placeholder="Your name" required />
            </div>
            <div>
              <div className="field-label">Email</div>
              <input className="field-input" type="email" placeholder="you@email.com" required />
            </div>
            <div>
              <div className="field-label">Message</div>
              <textarea className="field-textarea" placeholder="Tell me about your project..." />
            </div>
            <div>
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </div>
          </form>

          <div ref={sideRef} className="contact-side animate">
            {contacts.map((item, idx) => (
              <div key={idx} className="contact-side-row">
                <div className="icon-pill dynamic-pill">{item.icon}</div>
                <div>
                  <div className="about-contact-label">{item.label}</div>
                  {item.link ? (
                    <a className="about-contact-value" href={item.link} target="_blank" rel="noreferrer">
                      {item.value}
                    </a>
                  ) : (
                    <div className="about-contact-value">{item.value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
