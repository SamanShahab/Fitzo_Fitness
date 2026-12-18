import { useEffect, useState } from 'react';

const IntroSplash = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 800);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`intro-splash ${!isVisible ? 'fade-out' : ''}`}>
      <div className="splash-content">
        <div className="logo-container">
          <div className="logo-box" style={{ background: "linear-gradient(135deg, #00bfff 0%, #ff3366 100%)" }}>
            <svg width="80" height="80" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="8" r="4" fill="white"/>
              <path d="M20 12 L20 15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <ellipse cx="13" cy="16" rx="4" ry="3" fill="white"/>
              <ellipse cx="27" cy="16" rx="4" ry="3" fill="white"/>
              <path d="M13 17 L17 28 L23 28 L27 17" fill="white" opacity="0.95"/>
              <ellipse cx="10" cy="20" rx="3.5" ry="4.5" fill="white" transform="rotate(-20 10 20)"/>
              <ellipse cx="30" cy="20" rx="3.5" ry="4.5" fill="white" transform="rotate(20 30 20)"/>
              <path d="M13 18 L10 22" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M27 18 L30 22" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M10 22 L8 28" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <path d="M30 22 L32 28" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <line x1="20" y1="20" x2="20" y2="26" stroke="rgba(0,0,0,0.2)" strokeWidth="1"/>
              <line x1="18" y1="22" x2="22" y2="22" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5"/>
              <line x1="18" y1="25" x2="22" y2="25" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5"/>
            </svg>
          </div>
        </div>
        <h1 className="brand-name">
          <span className="brand-fitzo" style={{ background: "linear-gradient(135deg, #00bfff 0%, #ff3366 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>FITZO</span>
          <span className="brand-fitness">FITNESS</span>
        </h1>
        <div className="tagline">Transform Your Body, Transform Your Life</div>
      </div>
    </div>
  );
};

export default IntroSplash;
