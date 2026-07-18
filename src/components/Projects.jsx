import React, { useRef, useState } from 'react';
import { ExternalLink, Compass } from 'lucide-react';

const projects = [
  {
    title: 'Awwwards Portfolio',
    desc: 'A highly interactive, cinematic developer portfolio featuring custom canvas particle configurations, glassmorphic panel displays, smooth intersection observer states, and dynamic 3D hardware-accelerated card rotation physics.',
    image: '/sharique.jpg',
    tags: ['React.js', 'Vanilla CSS', 'HTML5 Canvas', 'Intersection Observer'],
    github: 'https://github.com/Sharique0wadud/my-portfolio-website',
    live: 'https://github.com/Sharique0wadud/my-portfolio-website',
    type: 'Frontend Showcase',
    lighthouse: 98,
    features: [
      'Interactive HTML5 Canvas particle field reacting to mouse vectors',
      'Smoothed lag-compensated cursor follow delay using LERP',
      'Unified responsive CSS grid and custom glassmorphism styles',
    ],
    challenges: 'Optimized rendering overhead by moving mouse followers out of React hooks and into global document variables, eliminating redundant re-renders.'
  },
  {
    title: 'Amul Kool Landing Page',
    desc: 'An ultra-premium, luxury branding landing page built to present dairy beverages in a sleek, dark e-commerce aesthetic. Features parallax scrolling, HSL color schemes, sleek typography layouts, and premium product display grid.',
    image: '/averon.jpg',
    tags: ['HTML5', 'CSS Grid', 'JavaScript (ES6)', 'Mobile Responsive'],
    github: 'https://github.com',
    live: 'https://github.com',
    type: 'Creative Design',
    lighthouse: 99,
    features: [
      'Visual asset grid featuring custom image frames and reflection layers',
      'Premium typography spacing optimized for modern screens',
      'Optimized viewport animations targeting 60FPS scrolling',
    ],
    challenges: 'Achieved a 99 Lighthouse performance rating by deferred script imports, minimizing CSS files volume, and optimizing media scaling.'
  },
  {
    title: 'MERN Full-Stack Portal',
    desc: 'A future full-stack dashboard portal linking Express backend routers and MySQL datasets to React dashboard states. Built to manage secure authentication, complex schema relations, API requests caching, and lazy loading.',
    image: 'placeholder',
    tags: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    github: 'https://github.com',
    live: 'https://github.com',
    type: 'Full Stack [Future]',
    lighthouse: 95,
    features: [
      'Secure JSON Web Tokens (JWT) user authentication cookies',
      'Relational database joins for complex data records mapping',
      'Dynamic dashboard metrics counting based on dataset filters',
    ],
    challenges: 'Structured modular API router paths to manage secure credentials authentication and prevent relational data loops.'
  },
];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});
  const [coords, setCoords] = useState({ x: '50%', y: '50%' });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Relative mouse percentage for gradient tracker
    const xPct = `${(x / rect.width) * 100}%`;
    const yPct = `${(y / rect.height) * 100}%`;
    setCoords({ x: xPct, y: yPct });

    // Rotate angle calculation
    const rotX = -(y - rect.height / 2) / (rect.height / 25);
    const rotY = (x - rect.width / 2) / (rect.width / 25);

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.05s ease',
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease',
    });
  };

  const isPlaceholder = project.image === 'placeholder';

  return (
    <div
      className="project-card-wrapper reveal active"
      style={{ '--index': index }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="project-card glass-panel"
        style={{
          ...tiltStyle,
          '--mouse-x-pct': coords.x,
          '--mouse-y-pct': coords.y,
        }}
      >
        {/* Shiny mouse glow follower on the card boundary */}
        <div className="project-card-shine" />

        {/* Responsive browser mockup device frame wrapper */}
        <div className="project-device-mockup">
          <div className="mockup-header-bar">
            <span className="mockup-dot dot-red" />
            <span className="mockup-dot dot-yellow" />
            <span className="mockup-dot dot-green" />
            <span className="mockup-address-bar">https://sharique.dev/{project.title.toLowerCase().replace(/\s+/g, '-')}</span>
          </div>

          <div className="project-img-wrapper">
            {isPlaceholder ? (
              <div className="project-placeholder-img">
                <Compass className="placeholder-icon animate-spin-slow" size={48} />
                <span>Future Deployment Pending</span>
              </div>
            ) : (
              <img src={project.image} alt={project.title} className="project-img" />
            )}
            <span className="project-type-tag">{project.type}</span>
          </div>
        </div>

        {/* Project details */}
        <div className="project-info">
          <div className="project-header-row">
            <h3 className="project-card-title">{project.title}</h3>
            {/* Lighthouse score badge */}
            <div className="lighthouse-badge" title="Lighthouse Performance Score">
              <span className="lighthouse-indicator-ring" style={{ '--score-offset': `${3.14 * 24 * (1 - project.lighthouse / 100)}` }} />
              <span className="lighthouse-score">{project.lighthouse}</span>
            </div>
          </div>
          
          <p className="project-card-desc">{project.desc}</p>
          
          {/* Key Features List */}
          <div className="project-features-box">
            <span className="info-section-label">Key Features</span>
            <ul className="project-features-list">
              {project.features.map((feat, fIdx) => (
                <li key={fIdx}>{feat}</li>
              ))}
            </ul>
          </div>

          {/* Challenges Solved */}
          <div className="project-challenge-box">
            <span className="info-section-label">Challenge Solved</span>
            <p className="project-challenge-desc">{project.challenges}</p>
          </div>
          
          <div className="project-tags">
            {project.tags.map((tag, idx) => (
              <span key={idx} className="project-tag">
                {tag}
              </span>
            ))}
          </div>

          <div className="project-links">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-btn btn-git"
              aria-label="View Source on GitHub"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ marginRight: '4px' }}>
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg> Code
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="project-btn btn-demo"
              aria-label="View Live Demo"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container projects-container">
        {/* Header */}
        <div className="section-header reveal active">
          <span className="subtitle">MY WORK</span>
          <h2 className="title gradient-text">Featured Projects</h2>
        </div>

        {/* Project Grid */}
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
