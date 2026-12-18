import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import bg1 from "../assets/bg1.jfif";

const heroImages = [
  img1,
  img2,
  img3
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section style={{
      minHeight: "100vh",
      background: `url(${bg1}) center/cover no-repeat`, //"linear-gradient(135deg, #000000 0%, #141414 100%)"
      display: "flex",
      alignItems: "center",
      padding: "0 4rem",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Subtle Grid Background */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundImage: "linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)",
        backgroundSize: "50px 50px",
        opacity: 0.5
      }} />

      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        width: "100%",
        display: "grid",
        gridTemplateColumns: "45% 55%",
        gap: "6rem",
        alignItems: "center",
        position: "relative",
        zIndex: 2
      }}>
        {/* Left Content */}
        <div style={{
          animation: "fadeInUp 0.8s ease-out"
        }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 20px",
            background: "rgba(239, 68, 68, 0.08)",
            borderRadius: "50px",
            marginBottom: "2rem",
            border: "1px solid rgba(239, 68, 68, 0.2)"
          }}>
            <div style={{
              width: "8px",
              height: "8px",
              background: "#ef4444",
              borderRadius: "50%",
              animation: "blink 2s infinite"
            }} />
            <span style={{
              color: "#ef4444",
              fontSize: "0.85rem",
              fontWeight: "600",
              letterSpacing: "0.5px"
            }}>PREMIUM FITNESS CLUB</span>
          </div>

          <h1 style={{
            fontSize: "clamp(3.5rem, 7vw, 6.5rem)",
            fontWeight: "800",
            lineHeight: "1.1",
            marginBottom: "1.5rem",
            color: "#ffffff",
            letterSpacing: "-2px"
          }}>
            Stay Healthy<br />
            With <span style={{
              background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              position: "relative"
            }}>
              Fitness Club
            </span>
          </h1>

          <p style={{
            fontSize: "1.1rem",
            lineHeight: "1.7",
            color: "rgba(255, 255, 255, 0.6)",
            marginBottom: "3rem",
            maxWidth: "480px",
            fontWeight: "400"
          }}>
            Transform your body and mind with expert trainers, cutting-edge equipment, 
            and a supportive community dedicated to your success.
          </p>

          <div style={{
            display: "flex",
            gap: "1rem",
            marginBottom: "4rem"
          }}>
            <button onClick={() => navigate('/login')} style={{
              background: "#ef4444",
              color: "white",
              border: "none",
              padding: "18px 40px",
              fontSize: "1rem",
              fontWeight: "600",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              letterSpacing: "0.3px"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#dc2626";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(239, 68, 68, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#ef4444";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}>
              Get Started
            </button>

            <button onClick={() => navigate('/login')} style={{
              background: "transparent",
              color: "white",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              padding: "18px 40px",
              fontSize: "1rem",
              fontWeight: "600",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              letterSpacing: "0.3px"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "white";
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)";
              e.currentTarget.style.background = "transparent";
            }}>
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "2rem",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)"
          }}>
            {[
              { value: "10K+", label: "Active Members" },
              { value: "50+", label: "Expert Trainers" },
              { value: "24/7", label: "Support" }
            ].map((stat, index) => (
              <div key={index}>
                <div style={{
                  fontSize: "2.2rem",
                  fontWeight: "700",
                  color: "#ffffff",
                  marginBottom: "0.25rem",
                  letterSpacing: "-1px"
                }}>{stat.value}</div>
                <div style={{
                  fontSize: "0.8rem",
                  color: "rgba(255, 255, 255, 0.5)",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  fontWeight: "500"
                }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div style={{
          position: "relative",
          height: "100%",
          minHeight: "700px",
          animation: "fadeInUp 0.8s ease-out 0.2s both"
        }}>
          {/* Professional Background Glow */}
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(239, 68, 68, 0.15) 0%, transparent 70%)",
            filter: "blur(80px)"
          }} />

          {heroImages.map((image, index) => (
            <div
              key={index}
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: "500px",
                height: "100%",
                opacity: index === currentImageIndex ? 1 : 0,
                transition: "opacity 1s ease-in-out",
                zIndex: 2
              }}
            >
              <div style={{
                position: "relative",
                width: "100%",
                height: "100%"
              }}>
                <img
                  src={image}
                  alt={`Fitness Model ${index + 1}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    filter: "brightness(1.05) contrast(1.1) saturate(1.05)",
                    maskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 100%)"
                  }}
                />
                {/* Professional Edge Light */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "2px",
                  height: "70%",
                  background: "linear-gradient(to bottom, transparent, #ef4444, transparent)",
                  filter: "blur(3px)",
                  opacity: 0.6
                }} />
              </div>
            </div>
          ))}

          {/* Minimal Accent Line */}
          <div style={{
            position: "absolute",
            bottom: "20%",
            left: "0",
            width: "60px",
            height: "2px",
            background: "linear-gradient(to right, #ef4444, transparent)"
          }} />

          {/* Navigation Dots */}
          <div style={{
            position: "absolute",
            bottom: "30px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "8px",
            zIndex: 10
          }}>
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                style={{
                  width: index === currentImageIndex ? "32px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: index === currentImageIndex ? "#ef4444" : "rgba(255, 255, 255, 0.3)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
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

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        @keyframes pulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.1);
            opacity: 0.5;
          }
        }

        @keyframes rotate {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        @media (max-width: 1024px) {
          section {
            padding: 2rem !important;
          }
          section > div {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          section > div > div:last-child {
            height: 500px !important;
          }
        }
      `}</style>
    </section>
  );
}
