import React, { useState, useEffect, useRef } from 'react';
import { Award, Briefcase, Coffee, Code2, Flame, FolderGit2, BookOpen } from 'lucide-react';

function AnimatedCounter({ end, duration = 2000, suffix = '' }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

export default function Experience() {
  const stats = [
    { label: 'Projects Completed', value: 15, suffix: '+', icon: <FolderGit2 className="stat-card-icon" /> },
    { label: 'Tech Stack Handled', value: 12, suffix: '+', icon: <Code2 className="stat-card-icon" /> },
    { label: 'Learning Hours', value: 1200, suffix: '+', icon: <BookOpen className="stat-card-icon" /> },
    { label: 'Cups of Coffee', value: 250, suffix: '+', icon: <Coffee className="stat-card-icon" /> },
    { label: 'Coding Streak Days', value: 150, suffix: '+', icon: <Flame className="stat-card-icon" /> },
  ];

  return (
    <section id="experience" className="section experience-section">
      <div className="container experience-container">
        {/* Header */}
        <div className="section-header reveal active">
          <span className="subtitle">CREDENTIALS & STATS</span>
          <h2 className="title gradient-text">Education & Impact</h2>
        </div>

        {/* Layout split: Left Side Education Timeline, Right Side Counters Grid */}
        <div className="experience-grid">
          {/* Left: Modern Timeline Card for B.Tech */}
          <div className="education-timeline-wrapper reveal active">
            <h3 className="sub-section-title">Education</h3>
            
            <div className="education-card glass-panel">
              <div className="education-glow-bulb" />
              <div className="education-header">
                <div className="edu-icon-wrapper">
                  <Award size={24} className="edu-award-icon" />
                </div>
                <div className="edu-meta">
                  <span className="edu-duration">2024 - Present</span>
                  <h4 className="edu-degree">Bachelor of Technology</h4>
                  <span className="edu-field">Computer Science Engineering</span>
                </div>
              </div>

              <div className="edu-body">
                <h5 className="edu-inst">Maharishi Dayanand University</h5>
                <span className="edu-year-badge">Third Year (Current)</span>
                
                <p className="edu-desc">
                  Currently pursuing B.Tech in Computer Science Engineering with a strong interest in software engineering, modern frontend frameworks, backend development, databases, and full stack application architectures.
                </p>
                
                <ul className="edu-points">
                  <li>Focusing on Data Structures & Algorithms and Database Systems</li>
                  <li>Applying engineering principles to create web applications</li>
                  <li>Deepening knowledge of microservices and secure backends</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right: High-performance stats counters */}
          <div className="stats-counters-wrapper reveal active">
            <h3 className="sub-section-title">Statistics</h3>
            
            <div className="stats-counters-grid">
              {stats.map((stat, idx) => (
                <div key={idx} className="stat-counter-card glass-panel">
                  <div className="counter-icon-box">{stat.icon}</div>
                  <div className="counter-data">
                    <h4 className="counter-number">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </h4>
                    <span className="counter-label">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
