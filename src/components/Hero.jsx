import React, { useState, useEffect, useRef } from 'react';
import { Mail, ArrowRight, Download } from 'lucide-react';

const titles = [
  'Full Stack Developer',
  'React Developer',
  'JavaScript Developer',
  'Future Software Engineer',
  'Creative Problem Solver',
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const delayBetween = 2000;

  // 3D image tilt refs & handlers
  const containerRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});

  useEffect(() => {
    let timer;
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText((prev) => prev.slice(0, -1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setDisplayText((prev) => currentTitle.slice(0, prev.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && displayText === currentTitle) {
      timer = setTimeout(() => setIsDeleting(true), delayBetween);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

  const handleMouseMove = (e) => {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Scale rotation angles (max 15 degrees)
    const rotateX = -y / (rect.height / 30);
    const rotateY = x / (rect.width / 30);

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.1s ease',
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease',
    });
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="section hero-section">
      <div className="container hero-container">
        {/* Left Side: Content */}
        <div className="hero-content reveal active">
          <span className="hero-welcome">WELCOME TO MY WORLD</span>
          
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text-accent text-glow">Sharique Wadood</span>
          </h1>

          <div className="hero-subtitle-container">
            <span className="hero-subtitle-prefix">I am a </span>
            <span className="hero-subtitle-text">{displayText}</span>
            <span className="hero-cursor">|</span>
          </div>

          <p className="hero-desc">
            I am a passionate Computer Science student currently pursuing my Bachelor of Technology in Computer Science Engineering at Maharishi Dayanand University. I enjoy building beautiful, interactive and high-performance web applications using modern technologies. My goal is to become a professional Full Stack Developer by mastering frontend and backend development while continuously improving my problem-solving and software engineering skills.
          </p>

          {/* CTAs */}
          <div className="hero-actions">
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects')}
              className="btn btn-primary"
            >
              View My Work <ArrowRight size={16} />
            </a>
            <a
              href="/resume.pdf"
              className="btn btn-secondary"
              download
            >
              Download Resume <Download size={16} />
            </a>
          </div>

          {/* Social Links */}
          <div className="hero-socials">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="mailto:shariquewadood@gmail.com" aria-label="Email">
              <Mail size={20} />
            </a>
            <a href="https://leetcode.com" target="_blank" rel="noreferrer" aria-label="LeetCode">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M16.102 17.93l-2.69 2.607c-.466.451-1.111.696-1.744.696a2.532 2.532 0 0 1-1.75-.696L3.486 14.28a2.36 2.36 0 0 1 0-3.376l7.433-7.202a2.527 2.527 0 0 1 1.75-.696c.633 0 1.278.245 1.744.696l2.69 2.607a.782.782 0 0 1 0 1.134.823.823 0 0 1-1.168 0l-2.69-2.607a.916.916 0 0 0-.576-.226c-.237 0-.472.086-.644.254L4.654 12.042a.786.786 0 0 0 0 1.125l6.433 6.233c.172.168.407.254.644.254.237 0 .472-.086.644-.254l2.69-2.607a.823.823 0 0 1 1.168 0 .782.782 0 0 1 0 1.137zm3.244-6.242h-3.834c-.452 0-.819-.356-.819-.796 0-.44.367-.796.819-.796h3.834c.452 0 .819.356.819.796 0 .44-.367.796-.819.796zm-1.047 3.327H11.517c-.452 0-.819-.356-.819-.796 0-.44.367-.796.819-.796h6.782c.452 0 .819.356.819.796 0 .44-.367.796-.819.796z" />
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Right Side: Framed Image Showcase */}
        <div className="hero-image-wrapper reveal active delay-200">
          <div
            className="futuristic-image-frame"
            ref={containerRef}
            style={tiltStyle}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Background elements under the photo */}
            <div className="frame-neon-ring" />
            <div className="frame-glowing-backlight" />
            
            {/* Image display container */}
            <div className="image-panel">
              <div className="glass-reflection-overlay" />
              <img
                src="/sharique.jpg"
                alt="Sharique Wadood Portrait"
                className="sharique-img"
              />
            </div>
            
            {/* Floating tech elements around frame */}
            <div className="frame-decor decor-tl">SW</div>
            <div className="frame-decor decor-br">EST. 2026</div>
            <div className="frame-tech-tag tag-react">React</div>
            <div className="frame-tech-tag tag-node">Node.js</div>
          </div>
        </div>

        {/* Scroll down mouse indicator */}
        <div className="hero-scroll-indicator">
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')} aria-label="Scroll Down">
            <span className="mouse-icon">
              <span className="wheel" />
            </span>
            <span className="scroll-label">Scroll Down</span>
          </a>
        </div>
      </div>
    </section>
  );
}
