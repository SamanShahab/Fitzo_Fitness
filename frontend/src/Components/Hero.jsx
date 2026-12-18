import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SharedNavbar from './SharedNavbar';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const HeroComponent = () => {
  const heroTextRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    // Initialize GSAP animations
    const ctx = gsap.context(() => {
      // Animate hero section elements
      gsap.from(heroTextRef.current?.querySelector('h1'), {
        duration: 1.2,
        y: 100,
        opacity: 0,
        ease: 'power3.out'
      });

      gsap.from(heroTextRef.current?.querySelector('p'), {
        duration: 1.2,
        y: 50,
        opacity: 0,
        delay: 0.3,
        ease: 'power3.out'
      });

      gsap.from(heroTextRef.current?.querySelector('.join-now-btn'), {
        duration: 1,
        scale: 0.8,
        opacity: 0,
        delay: 0.6,
        ease: 'back.out(1.7)'
      });
    });

    return () => ctx.revert(); // Cleanup animations
  }, []);

  return (
    <>
      <style>{`
        :root {
          --primary-black: #0a0a0a;
          --secondary-black: #1a1a1a;
          --accent-red: #ff4757;
          --accent-blue: #2ed8fa;
          --accent-yellow: #ffd700;
          --accent-purple: #9b59b6;
          --accent-green: #2ecc71;
        }
        
        body {
          font-family: 'Segoe UI', system-ui, sans-serif;
          background-color: var(--primary-black);
          color: white;
          overflow-x: hidden;
        }
        
        .navbar {
          background-color: rgba(10, 10, 10, 0.3) !important;
          backdrop-filter: blur(5px);
          transition: all 0.3s ease;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .navbar.scrolled {
          background-color: rgba(10, 10, 10, 0.7) !important;
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.15);
        }
        
        .video-background {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
        }
        
        .video-background video {
          position: fixed;
          top: 0;
          left: 0;
          min-width: 100%;
          min-height: 100%;
          width: auto;
          height: auto;
          z-index: -1;
          opacity: 0.7;
          filter: brightness(0.8);
          object-fit: cover;
        }
        
        .video-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(10,10,10,0.2) 0%, rgba(10,10,10,0.1) 20%, rgba(10,10,10,0.4) 50%, rgba(10,10,10,0.8) 100%);
          z-index: -1;
        }
        
        .nav-link-item {
          position: relative;
          padding: 5px 0;
        }
        
        .nav-link-item::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent-red);
          transition: width 0.3s ease;
        }
        
        .nav-link-item:hover::after {
          width: 100%;
        }
        
        .nav-link-item.blue:hover::after {
          background: var(--accent-blue);
        }
        
        .nav-link-item.yellow:hover::after {
          background: var(--accent-yellow);
        }
        
        .nav-link-item.purple:hover::after {
          background: var(--accent-purple);
        }
        
        .logo, .nav-links a, .menu-toggle, .get-started-btn {
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }
        
        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 70px;
            right: -100%;
            flex-direction: column;
            background-color: rgba(10, 10, 10, 0.95);
            backdrop-filter: blur(10px);
            width: 100%;
            text-align: center;
            transition: 0.3s;
            box-shadow: 0 10px 27px rgba(0, 0, 0, 0.2);
            padding: 2rem 0;
            z-index: 999;
          }
          
          .nav-links.active {
            right: 0;
          }
          
          .hero-text {
            padding: 0 1rem;
          }
          
          .navbar {
            background-color: rgba(10, 10, 10, 0.6) !important;
          }
        }
        
        .btn {
          transition: all 0.3s ease;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        
        .btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
        }
        
        .accent-red {
          color: var(--accent-red);
        }
        
        .bg-accent-red {
          background-color: var(--accent-red);
        }
        
        .bg-accent-green {
          background-color: var(--accent-green);
        }
        
        .bg-primary-black {
          background-color: var(--primary-black);
        }
      `}</style>

      {/* Video Background */}
      <div className="video-background">
        <video 
          ref={videoRef}
          autoPlay 
          muted 
          loop 
          playsInline
          id="bg-video"
        >
          <source src="../src/assets/video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay"></div>
      </div>

      <SharedNavbar />

      {/* Hero section */}
      <section id="home" className="hero-container">
        <div className="flex flex-col items-center justify-center h-full text-center px-4 pt-20">
          <div ref={heroTextRef} className="hero-text max-w-4xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Fitness for <span className="accent-red">Everyone</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-gray-200 max-w-2xl mx-auto">
              Join our community and achieve your fitness goals with expert trainers and personalized plans!
            </p>
            <button className="join-now-btn bg-accent-green hover:bg-green-600 text-white py-3 px-10 rounded-full text-xl font-bold btn">
              Join Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-black py-10 px-6 lg:px-12 border-t border-gray-800 mt-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="logo text-3xl font-bold accent-red mb-6 md:mb-0">Fitzo</div>
            
            <div className="text-gray-400 text-center md:text-right">
              <p>&copy; {new Date().getFullYear()} Fitzo Fitness. All rights reserved.</p>
              <p className="mt-2">Fitness for Everyone - Join the Revolution</p>
            </div>
          </div>
        </div>
      </footer>

    </>
  );
};

export default HeroComponent;

