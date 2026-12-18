import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiRefreshCw, FiClock, FiCheck } from "react-icons/fi";
import { IoRocketSharp } from "react-icons/io5";

export default function SubscriptionPlans({ onComplete }) {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [plans, setPlans] = useState([
    {
      id: "basic",
      name: "Basic",
      price: "$9.99",
      period: "/month",
      features: ["Basic workouts", "Nutrition tracking", "Progress monitoring", "Community access"],
      color: "#ef4444"
    },
    {
      id: "pro",
      name: "Pro",
      price: "$19.99",
      period: "/month",
      features: ["All Basic features", "Personal trainer", "Advanced analytics", "Custom meal plans"],
      color: "#dc2626"
    },
    {
      id: "elite",
      name: "Elite",
      price: "$29.99",
      period: "/month",
      features: ["All Pro features", "1-on-1 coaching", "VIP community", "Exclusive content"],
      color: "#ef4444"
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlans(prev => {
        const shuffled = [...prev];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = async (plan) => {
    const token = localStorage.getItem('accessToken');
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    if (!token || !currentUser.email) {
      // User not logged in, redirect to register
      localStorage.setItem('pendingSubscription', JSON.stringify(plan));
      navigate('/register', { state: { plan, fromSubscription: true } });
      return;
    }
    
    setSelectedPlan(plan.id);
    setIsSubscribing(true);
    
    setTimeout(() => {
      navigate('/payment', { state: { plan } });
      setIsSubscribing(false);
      setSelectedPlan(null);
    }, 500);
  };

  const handleShuffle = () => {
    setPlans(prev => {
      const shuffled = [...prev];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000",
      color: "white",
      padding: "60px 20px",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Animated Background Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: "2px",
            height: "2px",
            background: i % 2 === 0 ? "#ef4444" : "#ffffff",
            borderRadius: "50%",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
            opacity: 0.6
          }}
        />
      ))}

      <div style={{ position: "relative", zIndex: 1 }}>
        <h1 style={{
          fontSize: "3rem",
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: "15px",
          color: "#ffffff",
          animation: "fadeIn 1s ease-out"
        }}>
          Choose Your Plan
        </h1>
        <p style={{
          fontSize: "1.1rem",
          textAlign: "center",
          marginBottom: "30px",
          opacity: 0.8,
          animation: "fadeIn 1s ease-out"
        }}>
          Start your fitness journey today
        </p>

        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <button
            onClick={handleShuffle}
            style={{
              background: "#ef4444",
              color: "white",
              border: "none",
              padding: "12px 30px",
              borderRadius: "25px",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(239, 68, 68, 0.4)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 6px 25px rgba(239, 68, 68, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(239, 68, 68, 0.4)";
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <FiRefreshCw size={18} /> Shuffle Plans
            </span>
          </button>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "40px",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 20px"
        }}>
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
                borderRadius: "25px",
                padding: "35px",
                border: `2px solid ${plan.color}60`,
                boxShadow: `0 10px 40px ${plan.color}30`,
                backdropFilter: "blur(10px)",
                transition: "all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                animation: `cardEntrance 0.8s ease-out ${index * 0.2}s both`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-20px) scale(1.05) rotateY(5deg)";
                e.currentTarget.style.boxShadow = `0 20px 60px ${plan.color}50`;
                e.currentTarget.style.borderColor = plan.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1) rotateY(0deg)";
                e.currentTarget.style.boxShadow = `0 10px 40px ${plan.color}30`;
                e.currentTarget.style.borderColor = `${plan.color}60`;
              }}
            >
              {/* Animated Background Gradient */}
              <div style={{
                position: "absolute",
                top: "-50%",
                left: "-50%",
                width: "200%",
                height: "200%",
                background: `radial-gradient(circle, ${plan.color}20 0%, transparent 70%)`,
                animation: "rotate 10s linear infinite",
                pointerEvents: "none"
              }} />

              <div style={{ position: "relative", zIndex: 1 }}>
                <h3 style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  marginBottom: "20px",
                  color: plan.color,
                  textAlign: "center",
                  textShadow: `0 0 20px ${plan.color}80`,
                  animation: "textGlow 2s ease-in-out infinite alternate"
                }}>
                  {plan.name}
                </h3>

                <div style={{ marginBottom: "30px", textAlign: "center" }}>
                  <span style={{
                    fontSize: "3.5rem",
                    fontWeight: "bold",
                    color: "#fff",
                    textShadow: "0 0 10px rgba(255,255,255,0.5)",
                    display: "inline-block",
                    animation: "bounce 2s ease-in-out infinite"
                  }}>
                    {plan.price}
                  </span>
                  <span style={{ fontSize: "1.1rem", opacity: 0.7, color: "#fff" }}>
                    {plan.period}
                  </span>
                </div>

                <ul style={{ listStyle: "none", padding: 0, marginBottom: "35px" }}>
                  {plan.features.map((feature, i) => (
                    <li key={i} style={{
                      padding: "12px 0",
                      fontSize: "1rem",
                      opacity: 0.95,
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      transition: "all 0.3s ease",
                      animation: `slideIn 0.5s ease-out ${i * 0.1}s both`
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateX(10px)";
                      e.currentTarget.style.color = plan.color;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateX(0)";
                      e.currentTarget.style.color = "#fff";
                    }}>
                      <span style={{
                        color: plan.color,
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        animation: "checkmark 0.5s ease-out"
                      }}><FiCheck /></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSubscribe(plan)}
                  disabled={isSubscribing && selectedPlan === plan.id}
                  style={{
                    background: `linear-gradient(135deg, ${plan.color}, ${plan.color}dd)`,
                    color: "white",
                    border: "none",
                    padding: "18px 35px",
                    borderRadius: "30px",
                    fontSize: "1.1rem",
                    fontWeight: "700",
                    cursor: isSubscribing && selectedPlan === plan.id ? "not-allowed" : "pointer",
                    width: "100%",
                    transition: "all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
                    opacity: isSubscribing && selectedPlan === plan.id ? 0.7 : 1,
                    boxShadow: `0 5px 20px ${plan.color}40`,
                    position: "relative",
                    overflow: "hidden"
                  }}
                  onMouseEnter={(e) => {
                    if (!(isSubscribing && selectedPlan === plan.id)) {
                      e.currentTarget.style.transform = "scale(1.08) translateY(-3px)";
                      e.currentTarget.style.boxShadow = `0 10px 30px ${plan.color}60`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1) translateY(0)";
                    e.currentTarget.style.boxShadow = `0 5px 20px ${plan.color}40`;
                  }}
                >
                  <span style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: "8px", justifyContent: "center" }}>
                    {selectedPlan === plan.id && isSubscribing ? <><FiClock size={18} /> Processing...</> : <><IoRocketSharp size={18} /> Subscribe Now</>}
                  </span>
                  <div style={{
                    position: "absolute",
                    top: 0,
                    left: "-100%",
                    width: "100%",
                    height: "100%",
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                    animation: "shimmer 2s infinite"
                  }} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes cardEntrance {
          from {
            opacity: 0;
            transform: translateY(50px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes checkmark {
          0% { transform: scale(0) rotate(-45deg); }
          50% { transform: scale(1.2) rotate(0deg); }
          100% { transform: scale(1) rotate(0deg); }
        }

        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }

        @keyframes textGlow {
          from { text-shadow: 0 0 10px currentColor; }
          to { text-shadow: 0 0 20px currentColor, 0 0 30px currentColor; }
        }
      `}</style>
    </div>
  );
}
