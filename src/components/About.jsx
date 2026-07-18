import React from 'react';
import { Calendar, Layers, Terminal, Target } from 'lucide-react';

const stats = [
  {
    icon: <Calendar className="stat-icon" />,
    value: '3+ Years',
    label: 'Years Learning',
    desc: 'Computer Science foundation and practical build experience',
    color: '#00F5FF',
  },
  {
    icon: <Layers className="stat-icon" />,
    value: '15+ Projects',
    label: 'Projects Built',
    desc: 'Web applications, Landing pages, API backends, and databases',
    color: '#7C3AED',
  },
  {
    icon: <Terminal className="stat-icon" />,
    value: '12+ Core Tech',
    label: 'Technologies',
    desc: 'Mastered frontend, backend, databases, and engineering tools',
    color: '#00F5FF',
  },
  {
    icon: <Target className="stat-icon" />,
    value: 'Full Stack',
    label: 'Current Goal',
    desc: 'Mastering React, Node.js, Express.js and MySQL architectures',
    color: '#7C3AED',
  },
];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-container">
        {/* Section Header */}
        <div className="section-header reveal active" style={{ gridColumn: '1 / -1' }}>
          <span className="subtitle">MY BACKGROUND</span>
          <h2 className="title gradient-text">About Me</h2>
        </div>

        {/* Split Layout: Description & Metrics Grid */}
        <div className="about-grid">
          {/* Left Side: Bio text */}
          <div className="about-bio reveal active">
            <h3 className="bio-title">
              Crafting premium digital products with <span className="gradient-text-accent">aesthetic precision</span>
            </h3>
            
            <p className="bio-paragraph">
              I'm Sharique Wadood, a third-year B.Tech Computer Science Engineering student at Maharishi Dayanand University. I have built a strong foundation in frontend development with HTML, CSS, and JavaScript, and I am currently expanding my expertise in React, Node.js, Express.js, and MySQL to become a Full Stack Developer.
            </p>
            
            <p className="bio-paragraph">
              I enjoy transforming creative ideas into fast, responsive, and user-friendly web experiences. I believe in continuous learning, writing clean code, and creating modern digital products that combine stunning aesthetics with high performance.
            </p>

            <div className="bio-quote">
              "A successful web app does not just work. It inspires, connects, and provides an immersive visual journey."
            </div>
          </div>

          {/* Right Side: Animated Metric Cards */}
          <div className="about-stats-grid">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="about-stat-card glass-panel reveal active"
                style={{ '--index': i }}
              >
                <div className="stat-glow-effect" style={{ backgroundColor: stat.color }} />
                <div className="stat-icon-wrapper" style={{ borderColor: `${stat.color}30` }}>
                  {stat.icon}
                </div>
                <h4 className="stat-value">{stat.value}</h4>
                <span className="stat-label">{stat.label}</span>
                <p className="stat-desc">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
