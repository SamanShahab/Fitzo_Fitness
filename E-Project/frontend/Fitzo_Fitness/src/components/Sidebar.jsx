import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Dumbbell,
  Apple,
  TrendingUp,
  Award,
  Users,
  Smile,
  Camera,
  Mic,
  UserCheck,
  Settings,
  LogIn,
  CreditCard,
  X
} from "lucide-react";

const menuItems = [
  { path: "/dashboard", label: "Dashboard", icon: Home },
  { path: "/workouts", label: "Workouts", icon: Dumbbell },
  { path: "/nutrition", label: "Nutrition", icon: Apple },
  { path: "/progress", label: "Progress", icon: TrendingUp },
  { path: "/badges", label: "Badges", icon: Award },
  { path: "/community", label: "Community", icon: Users },
  { path: "/mood", label: "Mood", icon: Smile },
  { path: "/photos", label: "Photos", icon: Camera },
  { path: "/voice", label: "Voice", icon: Mic },
  { path: "/trainer", label: "Trainer", icon: UserCheck },
  { path: "/admin", label: "Admin", icon: Settings },
  { path: "/face-login", label: "Face Login", icon: LogIn },
  { path: "/subscription", label: "Subscription", icon: CreditCard },
];

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(4px)",
            zIndex: 999,
            animation: "fadeIn 0.3s ease-out"
          }}
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "320px",
          height: "100vh",
          background: "linear-gradient(180deg, rgba(15, 15, 35, 0.98) 0%, rgba(26, 26, 46, 0.98) 50%, rgba(22, 19, 62, 0.98) 100%)",
          backdropFilter: "blur(20px)",
          borderRight: "1px solid rgba(0, 191, 255, 0.1)",
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          zIndex: 1000,
          padding: "2rem 1.5rem",
          boxShadow: "4px 0 25px rgba(0, 0, 0, 0.3)",
          overflowY: "auto",
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(0, 191, 255, 0.3) transparent"
        }}
      >
        {/* Header */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2rem",
          paddingBottom: "1.5rem",
          borderBottom: "1px solid rgba(0, 191, 255, 0.1)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              background: "linear-gradient(135deg, #00bfff 0%, #9c27b0 100%)",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Dumbbell size={20} color="white" />
            </div>
            <div>
              <h2 style={{
                margin: 0,
                fontSize: "1.25rem",
                fontWeight: "700",
                background: "linear-gradient(135deg, #00bfff 0%, #9c27b0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                lineHeight: "1.2"
              }}>
                Fitzo Fitness
              </h2>
              <p style={{
                margin: 0,
                fontSize: "0.75rem",
                color: "rgba(255, 255, 255, 0.6)",
                fontWeight: "500"
              }}>
                Pro
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              width: "36px",
              height: "36px",
              background: "rgba(255, 107, 107, 0.1)",
              border: "1px solid rgba(255, 107, 107, 0.3)",
              borderRadius: "8px",
              color: "#ff6b6b",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "rgba(255, 107, 107, 0.2)";
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "rgba(255, 107, 107, 0.1)";
              e.target.style.transform = "scale(1)";
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav>
          <ul style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem"
          }}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={onClose}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.875rem 1rem",
                      borderRadius: "12px",
                      textDecoration: "none",
                      color: isActive ? "#00bfff" : "rgba(255, 255, 255, 0.8)",
                      fontSize: "0.95rem",
                      fontWeight: "500",
                      transition: "all 0.3s ease",
                      backgroundColor: isActive ? "rgba(0, 191, 255, 0.1)" : "transparent",
                      border: isActive ? "1px solid rgba(0, 191, 255, 0.2)" : "1px solid transparent",
                      position: "relative",
                      overflow: "hidden"
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.target.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
                        e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                        e.target.style.transform = "translateX(4px)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.target.style.backgroundColor = "transparent";
                        e.target.style.borderColor = "transparent";
                        e.target.style.transform = "translateX(0)";
                      }
                    }}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                    {isActive && (
                      <div style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: "4px",
                        background: "linear-gradient(135deg, #00bfff 0%, #9c27b0 100%)",
                        borderRadius: "0 2px 2px 0"
                      }}></div>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div style={{
          position: "absolute",
          bottom: "2rem",
          left: "1.5rem",
          right: "1.5rem",
          padding: "1rem",
          background: "rgba(255, 255, 255, 0.05)",
          borderRadius: "12px",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          textAlign: "center"
        }}>
          <p style={{
            margin: 0,
            fontSize: "0.8rem",
            color: "rgba(255, 255, 255, 0.6)",
            lineHeight: "1.4"
          }}>
            Transform your life with
            <br />
            <span style={{
              color: "#00bfff",
              fontWeight: "600"
            }}>
              Fitzo Fitness
            </span>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* Custom scrollbar */
        div::-webkit-scrollbar {
          width: 6px;
        }

        div::-webkit-scrollbar-track {
          background: transparent;
        }

        div::-webkit-scrollbar-thumb {
          background: rgba(0, 191, 255, 0.3);
          border-radius: 3px;
        }

        div::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 191, 255, 0.5);
        }

        @media (max-width: 768px) {
          div[style*="width: 320px"] {
            width: 280px !important;
          }
        }
      `}</style>
    </>
  );
}
