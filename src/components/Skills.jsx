import React, { useEffect, useState } from 'react';

const Skills = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const skillCategories = [
    { title: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C#', 'Java', 'C++', 'SQL'] },
    { title: 'Frameworks', items: ['React', 'React Native', '.NET', 'jQuery', 'Bootstrap', 'Angular'] },
    { title: 'Web & Mobile', items: ['HTML5', 'CSS3', 'PHP', 'REST APIs'] },
    { title: 'Databases', items: ['MySQL', 'SQL Server', 'Firebase'] },
  ];

  return (
    <section id="skills" className="section">
      <div className="section-header">
        <p className="section-kicker">Stack</p>
        <h2 className="section-title">Technical Skills</h2>
      </div>

      <div className="skills-grid">
        {skillCategories.map((cat, idx) => (
          <div key={cat.title} className={`card ${loaded ? 'animate' : ''}`}>
            <div className="skills-card-title">{cat.title}</div>
            <div className="skills-list">
              {cat.items.map((item) => (
                <span key={item} className="badge">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
