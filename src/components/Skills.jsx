import React from 'react';
import { Code, Server, Database, Cpu, ChevronDown } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Code className="skill-cat-icon" />,
    color: '#00F5FF',
    skills: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3 / Vanilla CSS', level: 90 },
      { name: 'JavaScript (ES6+)', level: 90 },
      { name: 'React.js', level: 85 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    title: 'Backend Development',
    icon: <Server className="skill-cat-icon" />,
    color: '#7C3AED',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'RESTful APIs', level: 85 },
    ],
  },
  {
    title: 'Database & Systems',
    icon: <Database className="skill-cat-icon" />,
    color: '#00F5FF',
    skills: [
      { name: 'MySQL', level: 75 },
      { name: 'SQL Querying', level: 80 },
      { name: 'Database Design', level: 70 },
    ],
  },
  {
    title: 'Tools & Workflows',
    icon: <Cpu className="skill-cat-icon" />,
    color: '#7C3AED',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'VS Code & Extensions', level: 90 },
      { name: 'Chrome DevTools', level: 85 },
    ],
  },
];

const timelineSteps = [
  { step: 'HTML', desc: 'Starting the journey. Learning structure, semantic layouts, and accessibility basics.' },
  { step: 'CSS', desc: 'Styling the web. Responsive grid, flexbox, custom variables, and keyframe animations.' },
  { step: 'JavaScript', desc: 'Adding logic. Script execution, DOM manipulation, asynchronous calls, and ES6 standard.' },
  { step: 'React', desc: 'Building modern interfaces. Component cycles, state, hooks, and single-page routing.' },
  { step: 'Node.js', desc: 'Server scripting. Handling local networks, file system APIs, and back-end execution.' },
  { step: 'Express', desc: 'Building web architectures. Rest routing, middleware integrations, and server structures.' },
  { step: 'MySQL', desc: 'Data persistence. Tables mapping, queries joining, and secure relational database setup.' },
  { step: 'Full Stack Developer', desc: 'Unifying design and backend. Developing scalable MERN/PERN styled web architectures.' },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container skills-container">
        {/* Header */}
        <div className="section-header reveal active">
          <span className="subtitle">MY EXPERTISE</span>
          <h2 className="title gradient-text">Skills & Journey</h2>
        </div>

        {/* Skill Cards Grid */}
        <div className="skills-grid">
          {skillCategories.map((cat, catIdx) => (
            <div
              key={catIdx}
              className="skill-category-card glass-panel reveal active"
              style={{ '--index': catIdx }}
            >
              <div className="skill-card-glow" style={{ backgroundColor: cat.color }} />
              <div className="skill-card-header">
                <div className="skill-icon-box" style={{ borderColor: `${cat.color}30`, color: cat.color }}>
                  {cat.icon}
                </div>
                <h3 className="skill-cat-title">{cat.title}</h3>
              </div>

              <div className="skill-bars-list">
                {cat.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="skill-bar-item">
                    <div className="skill-bar-labels">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div
                        className="skill-bar-fill"
                        style={{
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, ${cat.color}, ${cat.color === '#00F5FF' ? '#7C3AED' : '#00F5FF'})`,
                          boxShadow: `0 0 10px ${cat.color}50`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Learning Journey Timeline */}
        <div className="timeline-container reveal active">
          <h3 className="timeline-section-title">Learning Journey Timeline</h3>
          <p className="timeline-section-subtitle">A chronological track of my engineering growth</p>

          <div className="vertical-timeline">
            {/* Main vertical line */}
            <div className="timeline-line" />

            {timelineSteps.map((step, idx) => (
              <div
                key={idx}
                className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'} reveal active`}
                style={{ '--index': idx }}
              >
                {/* Node point on the line */}
                <div className="timeline-dot" />

                {/* Card Content */}
                <div className="timeline-card glass-panel">
                  <div className="timeline-badge">{idx + 1}</div>
                  <h4 className="timeline-step-name">{step.step}</h4>
                  <p className="timeline-step-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
