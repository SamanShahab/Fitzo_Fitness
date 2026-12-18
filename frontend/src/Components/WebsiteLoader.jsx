import { useState, useEffect } from 'react';
import bgImage from '../assets/bg.jfif';

const WebsiteLoader = ({ onLoadComplete }) => {
  const [progress, setProgress] = useState(0);
  const [showName, setShowName] = useState(false);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setShowName(true);
          setTimeout(() => onLoadComplete(), 1500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(progressInterval);
  }, [onLoadComplete]);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 99999,
      animation: showName ? 'fadeOut 0.8s ease-out forwards' : 'none',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        animation: 'bgPan 20s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(2px)'
      }} />
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }
        @keyframes fadeOut {
          to { opacity: 0; visibility: hidden; }
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(239, 68, 68, 0.6)); }
          50% { filter: drop-shadow(0 0 40px rgba(239, 68, 68, 0.9)); }
        }
        @keyframes bgZoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @keyframes bgPan {
          0% { transform: scale(1.2) translate(0, 0); }
          50% { transform: scale(1.2) translate(-5%, -5%); }
          100% { transform: scale(1.2) translate(0, 0); }
        }
      `}</style>

      {!showName ? (
        <>
          {/* Outer spinning ring */}
          <div style={{
            position: 'relative',
            width: '120px',
            height: '120px',
            marginBottom: '40px',
            zIndex: 1
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              border: '4px solid transparent',
              borderTopColor: '#ef4444',
              borderRightColor: '#ef4444',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }} />
            <div style={{
              position: 'absolute',
              inset: '10px',
              border: '3px solid transparent',
              borderBottomColor: '#dc2626',
              borderLeftColor: '#dc2626',
              borderRadius: '50%',
              animation: 'spin 1.5s linear infinite reverse'
            }} />
            <div style={{
              position: 'absolute',
              inset: '20px',
              background: 'linear-gradient(135deg, #ef4444, #dc2626)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'pulse 2s ease-in-out infinite',
              boxShadow: '0 0 30px rgba(239, 68, 68, 0.4)'
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
                <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/>
              </svg>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{
            width: '280px',
            height: '6px',
            background: 'rgba(239, 68, 68, 0.15)',
            borderRadius: '10px',
            overflow: 'hidden',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)',
            zIndex: 1,
            position: 'relative'
          }}>
            <div style={{
              width: `${progress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #ef4444, #dc2626, #ef4444)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite',
              borderRadius: '10px',
              transition: 'width 0.3s ease'
            }} />
          </div>

          {/* Progress text */}
          <div style={{
            marginTop: '20px',
            fontSize: '18px',
            fontWeight: '600',
            color: '#fff',
            letterSpacing: '2px',
            textShadow: '0 2px 10px rgba(0,0,0,0.8)',
            zIndex: 1,
            position: 'relative'
          }}>
            {progress}%
          </div>

          <style>{`
            @keyframes shimmer {
              0% { background-position: -200% 0; }
              100% { background-position: 200% 0; }
            }
          `}</style>
        </>
      ) : (
        <div style={{
          animation: 'slideUp 0.8s ease-out, glow 2s ease-in-out infinite',
          textAlign: 'center',
          zIndex: 1,
          position: 'relative'
        }}>
          <h1 style={{
            fontSize: '120px',
            fontWeight: '900',
            margin: 0,
            letterSpacing: '8px',
            textTransform: 'uppercase',
            textShadow: '0 10px 30px rgba(239, 68, 68, 0.5)'
          }}>
            <span style={{ color: '#ef4444' }}>F</span>
            <span style={{ color: '#ffffff' }}>ITZO</span>
          </h1>
          <div style={{
            marginTop: '20px',
            fontSize: '18px',
            color: '#fff',
            letterSpacing: '4px',
            fontWeight: '600',
            textShadow: '0 2px 10px rgba(0,0,0,0.8)'
          }}>
            FITNESS & WELLNESS
          </div>
        </div>
      )}
    </div>
  );
};

export default WebsiteLoader;
