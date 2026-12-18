import { useState, useEffect } from "react";

const heroImages = [
  "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Female fitness training
  "https://images.unsplash.com/photo-1616279967983-ec413476e824?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTd8fGZpdG5lc3N8ZW58MHx8MHx8fDA%3D", // Male gym workout
  // "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Male strength training
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Female gym session
  "https://images.unsplash.com/photo-1623946724822-ba48a838f3da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE5fHx8ZW58MHx8fHx8", // Male cardio workout
  // "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Female weight training
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Male fitness equipment
  "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Female yoga/pilates
  // "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Male crossfit
  "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Female HIIT training
  "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Male bodybuilding
  // "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Female functional training
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Male running/cardio
  "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Female stretching
  // "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Male boxing
  "https://images.unsplash.com/photo-1616279967983-ec413476e824?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTd8fGZpdG5lc3N8ZW58MHx8MHx8fDA%3D", // Female dance fitness
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 2000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section style={{
      position: "relative",
      minHeight: "80vh",
      display: "flex",
      alignItems: "center",
      overflow: "hidden",
      background: "linear-gradient(135deg, #e7664f 0%, #89cfc9 50%, #47da34 100%)"
    }}>
      {/* Background Images Carousel */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 1
      }}>
        {heroImages.map((image, index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundImage: `url(${image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: index === currentImageIndex ? 1 : 0,
              transition: "opacity 1s ease-in-out"
            }}
          />
        ))}
        {/* Overlay */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, rgba(162, 180, 128, 0.8) 0%, rgba(116, 85, 44, 0.7) 50%, rgba(13, 87, 37, 0.8) 100%)",
          zIndex: 2
        }} />
      </div>

      {/* Content */}
      <div style={{
        position: "relative",
        zIndex: 3,
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "2rem",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "4rem",
        alignItems: "center",
        width: "100%"
      }}>
        {/* Text Content */}
        <div style={{
          color: "white",
          animation: "fadeInUp 1s ease-out"
        }}>
          <h1 style={{
            fontSize: "3.5rem",
            fontWeight: "800",
            margin: "0 0 1rem 0",
            background: "linear-gradient(135deg, #991209 0%, #169e28 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            lineHeight: "1.1",
            letterSpacing: "-0.02em"
          }}>
            Transform Your Life with
            <br />
            <span style={{ fontSize: "4rem", fontWeight: "900" }}>Fitzo Fitness</span>
          </h1>

          <p style={{
            fontSize: "1.25rem",
            lineHeight: "1.6",
            margin: "0 0 2rem 0",
            color: "rgba(255, 255, 255, 0.9)",
            fontWeight: "400"
          }}>
            Discover the ultimate fitness platform designed to help you achieve your goals.
            Track workouts, monitor nutrition, analyze progress, and connect with a community
            of fitness enthusiasts. Your journey to a healthier, stronger you starts here.
          </p>

          <div style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap"
          }}>
            <button style={{
              background: "linear-gradient(135deg, #228d4b 0%, #58281f 100%)",
              color: "white",
              border: "none",
              padding: "1rem 2rem",
              borderRadius: "50px",
              fontSize: "1.1rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 8px 25px rgba(86, 190, 59, 0.3)",
              textTransform: "uppercase",
              letterSpacing: "0.5px"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-3px)";
              e.target.style.boxShadow = "0 12px 35px rgba(0, 191, 255, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 8px 25px rgba(0, 191, 255, 0.3)";
            }}
            >
              Start Your Journey
            </button>

            <button style={{
              background: "transparent",
              color: "#eef2f3",
              border: "2px solid #53da14",
              padding: "1rem 2rem",
              borderRadius: "50px",
              fontSize: "1.1rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
              textTransform: "uppercase",
              letterSpacing: "0.5px"
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#080403";
              e.target.style.color = "white";
              e.target.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = "#f3efea";
              e.target.style.transform = "translateY(0)";
            }}
            >
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div style={{
            display: "flex",
            gap: "2rem",
            marginTop: "3rem",
            flexWrap: "wrap"
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{
                fontSize: "2.5rem",
                fontWeight: "800",
                color: "#8b330a",
                marginBottom: "0.5rem"
              }}>10K+</div>
              <div style={{
                fontSize: "0.9rem",
                color: "rgba(255, 255, 255, 0.7)",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}>Active Users</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{
                fontSize: "2.5rem",
                fontWeight: "800",
                color: "#8b330a",
                marginBottom: "0.5rem"
              }}>500+</div>
              <div style={{
                fontSize: "0.9rem",
                color: "rgba(255, 255, 255, 0.7)",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}>Workouts</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{
                fontSize: "2.5rem",
                fontWeight: "800",
                color: "#8b330a",
                marginBottom: "0.5rem"
              }}>24/7</div>
              <div style={{
                fontSize: "0.9rem",
                color: "rgba(255, 255, 255, 0.7)",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}>Support</div>
            </div>
          </div>
        </div>

        {/* Visual Element */}
        <div style={{
          position: "relative",
          height: "500px",
          animation: "fadeInRight 1s ease-out"
        }}>
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "400px",
            height: "400px",
            background: "linear-gradient(135deg, rgba(0, 191, 255, 0.1) 0%, rgba(156, 39, 176, 0.1) 100%)",
            borderRadius: "50%",
            filter: "blur(40px)",
            animation: "pulse 3s infinite"
          }} />

          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "300px",
            height: "300px",
            background: "linear-gradient(135deg, rgba(0, 191, 255, 0.2) 0%, rgba(156, 39, 176, 0.2) 100%)",
            borderRadius: "50%",
            filter: "blur(30px)",
            animation: "pulse 3s infinite 1s"
          }} />

          <div style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <div style={{
              width: "200px",
              height: "200px",
              background: "linear-gradient(135deg, #4f9c2b 0%, #b08527 100%)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 20px 60px rgba(0, 191, 255, 0.4)",
              animation: "float 3s ease-in-out infinite"
            }}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M20.38 3.46L16 12l-4-9-4 9-4.38-8.54L2 12l1.73 4.73L.27 22.27 12 16l11.73 6.27L20.27 16.73 22 12l-3.62-8.54z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div style={{
        position: "absolute",
        bottom: "2rem",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 3,
        animation: "bounce 2s infinite"
      }}>
        <div style={{
          width: "30px",
          height: "50px",
          border: "2px solid rgba(255, 255, 255, 0.5)",
          borderRadius: "15px",
          display: "flex",
          justifyContent: "center"
        }}>
          <div style={{
            width: "4px",
            height: "10px",
            background: "rgba(255, 255, 255, 0.5)",
            borderRadius: "2px",
            marginTop: "8px",
            animation: "scrollDown 2s infinite"
          }} />
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.5;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }

        @keyframes scrollDown {
          0%, 100% {
            transform: translateY(0);
            opacity: 0.5;
          }
          50% {
            transform: translateY(8px);
            opacity: 1;
          }
        }

        @media (max-width: 768px) {
          section {
            min-height: 100vh;
          }

          .content {
            grid-template-columns: 1fr;
            gap: 2rem;
            text-align: center;
          }

          h1 {
            font-size: 2.5rem !important;
          }

          span {
            font-size: 3rem !important;
          }

          p {
            font-size: 1rem !important;
          }

          .stats {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}