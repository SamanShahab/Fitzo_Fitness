import React, { useEffect } from 'react';
import './Intro.css';

const Intro = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 6000); // Extended for better animation experience
    return () => clearTimeout(timer);
  }, [onComplete]);

  const fitzoLetters = ['F', 'I', 'T', 'Z', 'O'];
  const fitnessLetters = ['F', 'I', 'T', 'N', 'E', 'S', 'S'];

  return (
    <div className="intro-container">
      {/* Background Elements */}
      <div className="bg-element bg-element-1"></div>
      <div className="bg-element bg-element-2"></div>
      <div className="bg-element bg-element-3"></div>
      <div className="bg-element bg-element-4"></div>

      {/* Main Content */}
      <div className="intro-content">
        <div className="logo-container">
          <div className="logo-icon">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="50" fill="url(#gradient1)" stroke="white" strokeWidth="2"/>
              <path d="M35 45 L50 35 L65 45 L50 55 Z" fill="white"/>
              <path d="M45 55 L55 55 L55 75 L45 75 Z" fill="white"/>
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor:'#00bfff'}}/>
                  <stop offset="100%" style={{stopColor:'#9c27b0'}}/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        <div className="brand-text">
          <div className="word fitzo-word">
            {fitzoLetters.map((letter, index) => (
              <span
                key={index}
                className="letter fitzo-letter"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  '--letter-color': `hsl(${200 + index * 20}, 70%, 60%)`
                }}
              >
                {letter}
              </span>
            ))}
          </div>
          <div className="word fitness-word">
            {fitnessLetters.map((letter, index) => (
              <span
                key={index}
                className="letter fitness-letter"
                style={{
                  animationDelay: `${(fitzoLetters.length * 0.1 + index * 0.08) + 0.3}s`,
                  '--letter-color': `hsl(${180 + index * 15}, 75%, 65%)`
                }}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>

        <div className="tagline">
          <span className="tagline-text">Transform Your Life</span>
          <div className="tagline-underline"></div>
        </div>

        <div className="loading-indicator">
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
          <span className="loading-text">Preparing your fitness journey...</span>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="particle particle-1"></div>
      <div className="particle particle-2"></div>
      <div className="particle particle-3"></div>
      <div className="particle particle-4"></div>
      <div className="particle particle-5"></div>
    </div>
  );
};

export default Intro;