import { Bell, Dumbbell } from "lucide-react";

export default function Navbar({ onMenuClick }) {
  return (
    <nav style={{
      position: "sticky",
      top: 0,
      zIndex: 1000,
      background: "rgba(15, 15, 35, 0.95)",
      backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(0, 191, 255, 0.1)",
      padding: "1rem 2rem",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        {/* Logo */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem"
        }}>
          <div style={{
            width: "50px",
            height: "50px",
            background: "linear-gradient(135deg, #00bfff 0%, #9c27b0 100%)",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 15px rgba(0, 191, 255, 0.3)"
          }}>
            <Dumbbell size={24} color="white" />
          </div>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: "1.5rem",
              fontWeight: "700",
              background: "linear-gradient(135deg, #00bfff 0%, #9c27b0 100%)",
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
        </div>

        {/* Right Section */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem"
        }}>
          {/* Notification Bell */}
          <button style={{
            position: "relative",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.5rem",
            borderRadius: "8px",
            transition: "all 0.3s ease",
            color: "rgba(255, 255, 255, 0.8)"
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = "rgba(255, 255, 255, 0.1)"}
          onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
          >
            <Bell size={20} />
            {/* Notification Badge */}
            <span style={{
              position: "absolute",
              top: "4px",
              right: "4px",
              width: "8px",
              height: "8px",
              background: "linear-gradient(135deg, #ff6b6b, #ee5a24)",
              borderRadius: "50%",
              border: "2px solid rgba(15, 15, 35, 0.95)",
              animation: "pulse 2s infinite"
            }}></span>
          </button>

          {/* Menu Button */}
          <button
            onClick={onMenuClick}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "44px",
              height: "44px",
              background: "linear-gradient(135deg, #00bfff 0%, #9c27b0 100%)",
              border: "none",
              borderRadius: "12px",
              color: "white",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(0, 191, 255, 0.3)"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow = "0 6px 20px rgba(0, 191, 255, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 4px 15px rgba(0, 191, 255, 0.3)";
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.8;
          }
        }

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
        }
      `}</style>
    </nav>
  );
}
