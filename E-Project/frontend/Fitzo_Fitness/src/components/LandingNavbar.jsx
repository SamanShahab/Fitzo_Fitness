import { Link } from "react-router-dom";
import { Dumbbell } from "lucide-react";
import "./LandingNavbar.css";

export default function LandingNavbar() {
  return (
    <nav className="navbar-container" style={{
      position: "sticky",
      top: 0,
      zIndex: 1000,
      background: "rgba(48, 1, 1, 0.95)",
      backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(0, 191, 255, 0.1)",
      padding: "1rem 2rem",
      boxShadow: "0 4px 20px rgba(245, 156, 40, 0.3)"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div className="navbar-logo-box" style={{
            width: "50px",
            height: "50px",
            background: "linear-gradient(135deg, #00ff22 0%, #b04727 100%)",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 15px rgba(0, 191, 255, 0.3)"
          }}>
            <Dumbbell size={24} color="white" />
          </div>
          <div>
            <h1 className="logo-text" style={{
              margin: 0,
              fontSize: "1.5rem",
              fontWeight: "700",
              background: "linear-gradient(135deg, #48ff00 0%, #9c27b0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.02em"
            }}>
              Fitzo Fitness
            </h1>
            <p style={{
              margin: 0,
              fontSize: "0.75rem",
              color: "rgba(255, 255, 255, 0.6)",
              fontWeight: "500"
            }}>
              Transform Your Life
            </p>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="nav-links-container" style={{
          display: "flex",
          alignItems: "center",
          gap: "2rem"
        }}>
                    <Link to="/" className="nav-link" style={{
            color: "rgba(255, 255, 255, 0.8)",
            textDecoration: "none",
            fontWeight: "500",
            transition: "color 0.3s",
            padding: "0.5rem 1rem",
            borderRadius: "6px"
          }}
          onMouseEnter={(e) => e.target.style.color = "#ffae00"}
          onMouseLeave={(e) => e.target.style.color = "rgba(255, 255, 255, 0.8)"}
          >
            Home
          </Link>
          <Link to="/About" className="nav-link" style={{
            color: "rgba(255, 255, 255, 0.8)",
            textDecoration: "none",
            fontWeight: "500",
            transition: "color 0.3s",
            padding: "0.5rem 1rem",
            borderRadius: "6px"
          }}
          onMouseEnter={(e) => e.target.style.color = "#ffae00"}
          onMouseLeave={(e) => e.target.style.color = "rgba(255, 255, 255, 0.8)"}
          >
            About
          </Link>
          <Link to="/contact" className="nav-link" style={{
            color: "rgba(255, 255, 255, 0.8)",
            textDecoration: "none",
            fontWeight: "500",
            transition: "color 0.3s",
            padding: "0.5rem 1rem",
            borderRadius: "6px"
          }}
          onMouseEnter={(e) => e.target.style.color = "#ffae00"}
          onMouseLeave={(e) => e.target.style.color = "rgba(255, 255, 255, 0.8)"}
          >
            Contact
          </Link>
          <Link to="/Blogs" className="nav-link" style={{
            color: "rgba(255, 255, 255, 0.8)",
            textDecoration: "none",
            fontWeight: "500",
            transition: "color 0.3s",
            padding: "0.5rem 1rem",
            borderRadius: "6px"
          }}
          onMouseEnter={(e) => e.target.style.color = "#ffae00"}
          onMouseLeave={(e) => e.target.style.color = "rgba(255, 255, 255, 0.8)"}
          >
            Blogs
          </Link>
          <Link to="/login" className="btn-primary" style={{
            background: "linear-gradient(135deg, #4ada45 0%, #9c27b0 100%)",
            color: "white",
            textDecoration: "none",
            fontWeight: "500",
            padding: "0.5rem 1.5rem",
            borderRadius: "25px",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 15px rgba(0, 191, 255, 0.3)"
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "scale(1.05)";
            e.target.style.boxShadow = "0 6px 20px rgba(255, 187, 0, 0.5)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "scale(1)";
            e.target.style.boxShadow = "0 4px 15px rgba(0, 191, 255, 0.3)";
          }}
          >
            Login
          </Link>
          <Link to="/register" className="btn-secondary" style={{
            background: "transparent",
            color: "#ffa600",
            textDecoration: "none",
            fontWeight: "500",
            marginTop: "0.6rem",
            padding: "0.5rem 1.5rem",
            border: "2px solid #89cf48",
            borderRadius: "25px",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "#97d14c";
            e.target.style.color = "white";
            e.target.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "#bddfcb";
            e.target.style.transform = "scale(1)";
          }}
          >
            Register
          </Link>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          nav {
            padding: 1rem;
          }

          h1 {
            font-size: 1.25rem !important;
          }

          p {
            font-size: 0.7rem !important;
          }

          .nav-links-container {
            display: flex; /* keep links visible on mobile (allow horizontal scroll) */
          }
        }
      `}</style>
    </nav>
  );
}