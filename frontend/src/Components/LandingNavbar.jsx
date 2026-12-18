import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function LandingNavbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
    { path: "/blogs", label: "Blogs" }
  ];

  return (
    <nav style={{
      position: "sticky",
      top: 0,
      zIndex: 1000,
      background: scrolled ? "rgba(10, 10, 10, 0.98)" : "rgba(10, 10, 10, 0.95)",
      backdropFilter: "blur(20px)",
      borderBottom: `1px solid ${scrolled ? "rgba(255, 136, 0, 0.3)" : "rgba(255, 136, 0, 0.1)"}`,
      padding: scrolled ? "0.8rem 2rem" : "1rem 2rem",
      boxShadow: scrolled ? "0 8px 32px rgba(255, 136, 0, 0.4)" : "0 4px 20px rgba(255, 136, 0, 0.2)",
      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.8rem" }}>
          <div className="navbar-logo-box" style={{
            width: scrolled ? "45px" : "50px",
            height: scrolled ? "45px" : "50px",
            background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 15px rgba(239, 68, 68, 0.4)",
            transition: "all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.15) rotate(5deg)";
            e.currentTarget.style.boxShadow = "0 8px 25px rgba(239, 68, 68, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1) rotate(0deg)";
            e.currentTarget.style.boxShadow = "0 4px 15px rgba(239, 68, 68, 0.4)";
          }}>
            <span style={{
              fontSize: scrolled ? "1.5rem" : "1.8rem",
              fontWeight: "900",
              color: "white",
              textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
              transition: "all 0.3s ease"
            }}>F</span>
          </div>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: scrolled ? "1.3rem" : "1.5rem",
              fontWeight: "900",
              background: "linear-gradient(135deg, #ef4444 0%, #ffffff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "0.05em",
              transition: "all 0.3s ease"
            }}>
              FITZO
            </h1>
            <p style={{
              margin: 0,
              fontSize: "0.75rem",
              color: "rgba(255, 255, 255, 0.6)",
              fontWeight: "300",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              transition: "all 0.3s ease"
            }}>
              FITNESS
            </p>
          </div>
        </Link>

        {/* Navigation Links */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem"
        }}>
          {navLinks.map((link, index) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  color: isActive ? "#ef4444" : "rgba(255, 255, 255, 0.8)",
                  textDecoration: "none",
                  fontWeight: isActive ? "700" : "500",
                  padding: "0.6rem 1.2rem",
                  borderRadius: "8px",
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  background: isActive ? "rgba(239, 68, 68, 0.15)" : "transparent",
                  border: isActive ? "1px solid rgba(239, 68, 68, 0.3)" : "1px solid transparent",
                  animation: `slideIn 0.5s ease-out ${index * 0.1}s both`
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "#ef4444";
                    e.currentTarget.style.background = "rgba(239, 68, 68, 0.1)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(239, 68, 68, 0.3)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "rgba(255, 255, 255, 0.8)";
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }
                }}
              >
                <span style={{ position: "relative", zIndex: 1 }}>{link.label}</span>
                {isActive && (
                  <div style={{
                    position: "absolute",
                    bottom: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "60%",
                    height: "2px",
                    background: "#ef4444",
                    animation: "expandWidth 0.4s ease-out"
                  }} />
                )}
              </Link>
            );
          })}
          
          <Link
            to="/login"
            style={{
              background: "#ef4444",
              color: "white",
              textDecoration: "none",
              fontWeight: "600",
              padding: "0.6rem 1.5rem",
              borderRadius: "25px",
              transition: "all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
              boxShadow: "0 4px 15px rgba(239, 68, 68, 0.3)",
              position: "relative",
              overflow: "hidden",
              animation: "slideIn 0.5s ease-out 0.4s both"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.08) translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(239, 68, 68, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1) translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(239, 68, 68, 0.3)";
            }}
          >
            <span style={{ position: "relative", zIndex: 1 }}>Login</span>
            <div style={{
              position: "absolute",
              top: 0,
              left: "-100%",
              width: "100%",
              height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
              animation: "shimmer 3s infinite"
            }} />
          </Link>
          
          <Link
            to="/register"
            style={{
              background: "transparent",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: "600",
              padding: "0.6rem 1.5rem",
              border: "2px solid rgba(239, 68, 68, 0.5)",
              borderRadius: "25px",
              transition: "all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
              position: "relative",
              overflow: "hidden",
              animation: "slideIn 0.5s ease-out 0.5s both",
              boxShadow: "0 0 20px rgba(239, 68, 68, 0.2)"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#ef4444";
              e.currentTarget.style.borderColor = "#ef4444";
              e.currentTarget.style.color = "white";
              e.currentTarget.style.transform = "scale(1.08) translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(239, 68, 68, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.5)";
              e.currentTarget.style.color = "#ffffff";
              e.currentTarget.style.transform = "scale(1) translateY(0)";
              e.currentTarget.style.boxShadow = "0 0 20px rgba(239, 68, 68, 0.2)";
            }}
          >
            <span style={{ position: "relative", zIndex: 1 }}>Register</span>
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes logoFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes textGlow {
          from { filter: drop-shadow(0 0 5px rgba(255, 136, 0, 0.5)); }
          to { filter: drop-shadow(0 0 15px rgba(156, 39, 176, 0.5)); }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes expandWidth {
          from { width: 0; }
          to { width: 60%; }
        }

        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }

        @media (max-width: 768px) {
          nav {
            padding: 1rem !important;
          }

          h1 {
            font-size: 1.25rem !important;
          }

          p {
            font-size: 0.7rem !important;
          }

          .nav-links-container {
            gap: 0.3rem !important;
          }

          a {
            padding: 0.5rem 0.8rem !important;
            font-size: 0.9rem !important;
          }
        }
      `}</style>
    </nav>
  );
}
