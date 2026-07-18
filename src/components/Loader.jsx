import React, { useState, useEffect } from 'react';

export default function Loader({ onFinish }) {
  const [percent, setPercent] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    let currentPercent = 0;
    const interval = setInterval(() => {
      // Accelerate or vary the loading speed slightly for realism
      const step = Math.floor(Math.random() * 8) + 2;
      currentPercent = Math.min(currentPercent + step, 100);
      setPercent(currentPercent);

      if (currentPercent === 100) {
        clearInterval(interval);
        // Start exit fade animation after short pause
        setTimeout(() => {
          setIsFading(true);
          // Let the fade animation complete
          setTimeout(() => {
            onFinish();
          }, 800);
        }, 500);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className={`loader-overlay ${isFading ? 'fade-out' : ''}`}>
      <div className="loader-content">
        {/* Animated Brand Logo */}
        <div className="loader-logo-wrapper">
          <span className="loader-logo">SW</span>
          <span className="loader-logo-dot">.</span>
        </div>

        {/* Cinematic bar indicator */}
        <div className="loader-progress-track">
          <div className="loader-progress-fill" style={{ width: `${percent}%` }} />
        </div>

        {/* Counter percentage details */}
        <div className="loader-counter">
          <span className="loader-label">Preloading Assets</span>
          <span className="loader-percent">{percent}%</span>
        </div>
      </div>
      
      {/* Background slide effects */}
      <div className="loader-panel panel-left" />
      <div className="loader-panel panel-right" />
    </div>
  );
}
