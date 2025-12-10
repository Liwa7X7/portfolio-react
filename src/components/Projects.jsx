import React from 'react'
import ProjectModal from './ProjectModal'
import { getImage } from './GetImage'

// Temporary placeholder images (you can replace with your own)
const randomImage = (id) => `https://picsum.photos/seed/${id}/600/400`

const projects = [  {
    title: 'FitCalorie',
    period: '2025 – Present',
    description:
      'Cross-platform mobile application with AI-based calorie tracking, nutrition insights, and personalized recommendations.',
    tech: ['React Native', 'TypeScript', 'Python', 'TensorFlow Lite', 'Firebase'],
    image: getImage('login.png'),
    images: [      getImage('loginarab.png'),
      getImage('login.png'),
      getImage('createaccount.png'),
      getImage('createaccount2.png'),
      getImage('scan.png'),
      getImage('analysefod.png'),
      getImage('history.png'),
      getImage('suggestion.png'),
      getImage('profile.png'),
  

    ],
  },
  {
    title: 'Driver Vigilance Monitoring System',
    period: '2024 – 2025',
    description:
      'Real-time driver vigilance monitoring using computer vision and IoT hardware.',
    tech: ['Python', 'OpenCV', 'AI Models', 'Raspberry Pi', 'Arduino'],
    image: getImage('1.png'),
    images: [      getImage('2.png'),
      getImage('3.png'),
      getImage('4.png'),
      getImage('5.png'),
      getImage('6.png'),
      getImage('7.png'),
      getImage('8.png'),
      getImage('10.png'), 
    ],
  },
  {
    title: 'Educational Website with LLM Chatbot',
    period: 'Oct 2024 – Dec 2024',
    description:
      'Interactive educational platform with a GPT-2 chatbot for real-time question answering.',
    tech: ['React', 'Node.js', 'GPT-2'],
    image: randomImage('llm-main'),
    images: [      randomImage('llm1'),
      randomImage('llm2'),
    ],
  },
  {
    title: 'Environmental Awareness Application',
    period: 'Sep 2023 – Dec 2023',
    description:
      'Mobile app for ecological campaigns and community engagement.',
    tech: ['React Native'],
    image: randomImage('eco-main'),
    images: [      randomImage('eco1'),
      randomImage('eco2'),
    ],
  },
]

const Projects = () => {
  const [selected, setSelected] = React.useState(null)
  React.useEffect(() => {
  const handleMove = (e) => {
    const badge = e.currentTarget;
    const rect = badge.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    badge.style.setProperty("--mx", `${x}%`);
    badge.style.setProperty("--my", `${y}%`);
  };

  const badges = document.querySelectorAll(".badge");

  badges.forEach((badge) => {
    badge.addEventListener("mousemove", handleMove);
  });

  return () => {
    badges.forEach((badge) => {
      badge.removeEventListener("mousemove", handleMove);
    });
  };
}, []);


  return (
    <section id="projects" className="section">
      <div className="section-header">
        <p className="section-kicker">Selected Work</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          A selection of AI, IoT, and mobile projects that showcase my end-to-end development experience.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.title} className="card project-card">
            {/* PROJECT IMAGE */}
            <div style={{ borderRadius: '16px', overflow: 'hidden' }}>
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width: '100%',
                  height: '180px',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            {/* CONTENT */}
            <div style={{ marginTop: '12px' }}>
              <div className="project-title">{project.title}</div>
              <div className="project-meta">{project.period}</div>
            </div>

            <p className="project-desc">{project.description}</p>

            <div className="badge-row">
              {project.tech.map((tag) => (
                <span key={tag} className="badge">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-footer">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setSelected(project)}
              >
                View Details
              </button>
            </div>
          </article>
        ))}
      </div>
      

      {/* Modal: Conditionally rendered inside component */}
      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
    
  )
}

export default Projects