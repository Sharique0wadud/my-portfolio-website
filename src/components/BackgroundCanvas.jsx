import React, { useEffect, useRef } from 'react';

export default function BackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse state
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      active: false,
    };

    // Particle settings
    const particles = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 25000)); // Cap for mobile performance

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.color = Math.random() > 0.6 
          ? 'rgba(0, 245, 255, ' + (Math.random() * 0.4 + 0.1) + ')' 
          : Math.random() > 0.5 
            ? 'rgba(124, 58, 237, ' + (Math.random() * 0.4 + 0.1) + ')' 
            : 'rgba(255, 255, 255, ' + (Math.random() * 0.3 + 0.05) + ')';
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
        this.pulseDir = Math.random() > 0.5 ? 1 : -1;
        this.alpha = Math.random() * 0.6 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around boundaries
        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;

        // Pulsing stars effect
        this.alpha += this.pulseSpeed * this.pulseDir;
        if (this.alpha > 0.8 || this.alpha < 0.1) {
          this.pulseDir *= -1;
        }

        // Mouse gravity influence (subtle pull)
        if (mouse.active) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180) {
            const force = (180 - dist) / 180;
            this.x += (dx / dist) * force * 0.5;
            this.y += (dy / dist) * force * 0.5;
          }
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.shadowBlur = this.size * 3;
        ctx.shadowColor = this.color.includes('0, 245, 255') ? '#00F5FF' : '#7C3AED';
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Handle resizing
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track mouse coordinates
    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;

      // Update global CSS variables for high-performance stylesheet tracking
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Lerp mouse coordinates for smooth custom follower
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      // Update CSS variables for smoothed mouse coordinates (for custom halo elements)
      document.documentElement.style.setProperty('--mouse-smooth-x', `${mouse.x}px`);
      document.documentElement.style.setProperty('--mouse-smooth-y', `${mouse.y}px`);

      // Update and draw particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      {/* CSS-based visual grids and aurora lighting overlays */}
      <div className="bg-grid-overlay" />
      <div className="noise-texture" />
      <div className="glow-blob glow-cyan" style={{ top: '10%', left: '-10%' }} />
      <div className="glow-blob glow-purple" style={{ bottom: '20%', right: '-15%' }} />
      <div className="glow-blob glow-cyan animate-float" style={{ bottom: '10%', left: '20%', width: '300px', height: '300px' }} />
    </>
  );
}
