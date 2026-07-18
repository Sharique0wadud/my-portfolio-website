import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Product Lead, TechVibe',
    text: "Sharique possesses a rare combination of strong visual sensibilities and solid technical capabilities. He built a frontend layout for our internal systems that completely surpassed our expectations in terms of responsiveness and micro-interactions.",
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
  },
  {
    name: 'Rohit Sharma',
    role: 'Senior Engineer, CloudScale',
    text: "Working with Sharique on backend integrations was incredibly productive. His database query structures in MySQL were clean and optimized, and his Express routers were perfectly modular. For an engineering student, his maturity in codebase management is impressive.",
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
  },
  {
    name: 'Elena Rostova',
    role: 'Creative Director, PixelCraft',
    text: 'His attention to detail when executing transitions and UI layouts is what makes Sharique stand out. He treats web applications as interactive art. The portfolio he built for our brand design concept looked premium, sleek, and ran flawlessly.',
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container testimonials-container">
        {/* Header */}
        <div className="section-header reveal active">
          <span className="subtitle">ENDORSEMENTS</span>
          <h2 className="title gradient-text">Testimonials</h2>
        </div>

        {/* Carousel Panel */}
        <div className="testimonials-carousel-wrapper reveal active">
          <Quote className="carousel-quote-icon" size={60} />
          
          <div className="testimonial-slider-track">
            {testimonials.map((t, idx) => {
              let positionClass = 'next-slide';
              if (idx === activeIndex) {
                positionClass = 'active-slide';
              } else if (
                idx === activeIndex - 1 ||
                (activeIndex === 0 && idx === testimonials.length - 1)
              ) {
                positionClass = 'prev-slide';
              }

              return (
                <div key={idx} className={`testimonial-slide ${positionClass}`}>
                  <p className="testimonial-text">"{t.text}"</p>
                  
                  <div className="testimonial-stars">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} size={16} className="star-icon" fill="currentColor" />
                    ))}
                  </div>

                  <div className="testimonial-profile">
                    <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                    <div className="testimonial-meta">
                      <h4 className="testimonial-name">{t.name}</h4>
                      <span className="testimonial-role">{t.role}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="carousel-controls">
            <button className="carousel-control-btn btn-prev" onClick={handlePrev} aria-label="Previous slide">
              <ChevronLeft size={20} />
            </button>
            
            <div className="carousel-dots">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  className={`carousel-dot-indicator ${idx === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button className="carousel-control-btn btn-next" onClick={handleNext} aria-label="Next slide">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
