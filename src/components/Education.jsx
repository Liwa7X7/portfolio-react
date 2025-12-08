import React, { useEffect, useState } from 'react';

const Education = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Trigger fade-up animation on mount
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="education" className="section">
      <div className="section-header">
        <p className="section-kicker">Background</p>
        <h2 className="section-title">Education</h2>
      </div>

      <div className="edu-grid">
        <div className={`card ${loaded ? 'animate' : ''}`}>
          <div className="edu-title">Bachelor&apos;s Degree in Computer Science & Multimedia</div>
          <div className="edu-school">University of Kairouan</div>
          <div className="edu-range">2022 – 2025</div>
        </div>
        <div className={`card ${loaded ? 'animate' : ''}`}>
          <div className="edu-title">High School Diploma in Computer Science</div>
          <div className="edu-school">Lycée Abed Alaziz Khouja</div>
          <div className="edu-range">2018 – 2022</div>
        </div>
      </div>
    </section>
  );
};

export default Education;
