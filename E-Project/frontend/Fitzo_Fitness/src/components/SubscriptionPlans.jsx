import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SubscriptionPlans({ onComplete }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isSubscribing, setIsSubscribing] = useState(false);

  const allPlans = [
    {
      id: "basic-monthly",
      name: "Basic",
      price: "$9.99",
      period: "/month",
      features: ["Basic workouts", "Nutrition tracking", "Progress monitoring", "Community access"],
      color: "#00bfff",
      popular: false,
      type: "monthly",
    },
    {
      id: "pro-monthly",
      name: "Pro",
      price: "$19.99",
      period: "/month",
      features: ["All Basic features", "Personal trainer sessions", "Advanced analytics", "Custom meal plans"],
      color: "#9c27b0",
      popular: true,
      type: "monthly",
    },
    {
      id: "elite-monthly",
      name: "Elite",
      price: "$29.99",
      period: "/month",
      features: ["All Pro features", "1-on-1 coaching", "VIP community", "Exclusive content"],
      color: "#ff9800",
      popular: false,
      type: "monthly",
    },
    {
      id: "basic-yearly",
      name: "Basic",
      price: "$99.99",
      period: "/year",
      originalPrice: "$119.88",
      features: ["Basic workouts", "Nutrition tracking", "Progress monitoring", "Community access"],
      color: "#00bfff",
      popular: false,
      type: "yearly",
      savings: "Save 17%",
    },
    {
      id: "pro-yearly",
      name: "Pro",
      price: "$199.99",
      period: "/year",
      originalPrice: "$239.88",
      features: ["All Basic features", "Personal trainer sessions", "Advanced analytics", "Custom meal plans"],
      color: "#9c27b0",
      popular: false,
      type: "yearly",
      savings: "Save 17%",
    },
    {
      id: "elite-yearly",
      name: "Elite",
      price: "$299.99",
      period: "/year",
      originalPrice: "$359.88",
      features: ["All Pro features", "1-on-1 coaching", "VIP community", "Exclusive content"],
      color: "#ff9800",
      popular: false,
      type: "yearly",
      savings: "Save 17%",
    },
  ];

  // ✅ Instant load (no empty screen)
  const [monthlyPlans, setMonthlyPlans] = useState(
    allPlans.filter((p) => p.type === "monthly")
  );
  const [yearlyPlans, setYearlyPlans] = useState(
    allPlans.filter((p) => p.type === "yearly")
  );

  // 🔁 Shuffle after 3s, then every 10s
  useEffect(() => {
    const timeout = setTimeout(() => {
      handleShuffle();
    }, 3000);

    const interval = setInterval(() => {
      handleShuffle();
    }, 10000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const handleShuffle = () => {
    setMonthlyPlans((prev) => shuffleArray(prev));
    setYearlyPlans((prev) => shuffleArray(prev));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 10 },
    },
  };

  const handleSubscribe = async (plan) => {
    setSelectedPlan(plan.id);
    setIsSubscribing(true);

    try {
      window.scrollTo(0, 0);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success(`Successfully subscribed to ${plan.name} plan! Welcome to Fitzo Fitness! 🎉`, {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: {
          background: "linear-gradient(135deg, #00ff15 0%, #9c27b0 100%)",
          color: "white",
          borderRadius: "10px",
          boxShadow: "0 8px 24px rgba(0, 191, 255, 0.3)",
          fontSize: "1rem",
          fontWeight: "600",
          padding: "16px"
        }
      });
      onComplete(plan);
    } catch (error) {
      window.scrollTo(0, 0);
      toast.error("Subscription failed. Please try again.", {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        style: {
          background: "linear-gradient(135deg, #ff4757 0%, #ff6b6b 100%)",
          color: "white",
          borderRadius: "10px",
          boxShadow: "0 8px 24px rgba(255, 71, 87, 0.3)",
          fontSize: "1rem",
          fontWeight: "600",
          padding: "16px"
        }
      });
    } finally {
      setIsSubscribing(false);
      setSelectedPlan(null);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "white",
        padding: "60px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: "15px",
          textShadow: "0 0 20px rgba(238, 148, 46, 0.3)",
        }}
      >
        Choose Your Plan
      </h1>
      <p
        style={{
          fontSize: "1rem",
          textAlign: "center",
          marginBottom: "20px",
          opacity: 0.7,
        }}
      >
        Start your fitness journey today
      </p>

      <button
        onClick={handleShuffle}
        style={{
          background: "linear-gradient(45deg, #ffae00, #9c27b0)",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "25px",
          fontSize: "0.9rem",
          fontWeight: "600",
          cursor: "pointer",
          marginBottom: "20px",
          transition: "all 0.3s ease",
        }}
      >
        Shuffle Plans
      </button>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "40px",
          width: "100%",
          maxWidth: "1200px",
        }}
      >
        {/* Monthly Plans */}
        <div style={{ textAlign: "center", marginBottom: "10px" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "600", color: "#ff6600" }}>
            Monthly Plans
          </h2>
          <p style={{ fontSize: "0.9rem", opacity: 0.7 }}>Pay month to month</p>
        </div>

        <motion.div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {monthlyPlans.map((plan) => (
            <motion.div
              key={plan.id}
              layout
              layoutTransition={{ type: "spring", stiffness: 80, damping: 15 }}
              variants={cardVariants}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: plan.popular
                  ? "linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(0,191,255,0.05))"
                  : "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
                borderRadius: "16px",
                padding: "25px 20px",
                width: "280px",
                textAlign: "center",
                border: plan.popular
                  ? "1px solid rgba(0,191,255,0.3)"
                  : "1px solid rgba(255,255,255,0.1)",
                boxShadow: plan.popular
                  ? "0 8px 32px rgba(0,191,255,0.2)"
                  : "0 4px 20px rgba(0,0,0,0.2)",
                backdropFilter: "blur(10px)",
                position: "relative",
                cursor: "pointer",
              }}
            >
              {plan.popular && (
                <div
                  style={{
                    position: "absolute",
                    top: "-10px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "linear-gradient(45deg, #00bfff, #0099cc)",
                    color: "white",
                    padding: "4px 12px",
                    borderRadius: "12px",
                    fontSize: "0.75rem",
                    fontWeight: "bold",
                  }}
                >
                  Most Popular
                </div>
              )}

              <h3
  style={{
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "15px",
    color: plan.color,
    transition: "all 0.3s ease",
    cursor: "pointer"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#ffae00";
    e.currentTarget.style.textShadow = "0 0 10px #ffae00";
    e.currentTarget.style.transform = "scale(1.05)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = plan.color;
    e.currentTarget.style.textShadow = "none";
    e.currentTarget.style.transform = "scale(1)";
  }}
>
  {plan.name}
</h3>


              <div style={{ marginBottom: "20px", display: "flex", alignItems: "baseline", justifyContent: "center", gap: "5px" }}>
  <span
    style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#00bfff", transition: "all 0.3s ease", cursor: "pointer" }}
    onMouseOver={(e) => {
      e.currentTarget.style.color = "#ffae00";
      e.currentTarget.style.textShadow = "0 0 8px #ffae00";
      e.currentTarget.style.transform = "scale(1.05)";
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.color = "#00bfff";
      e.currentTarget.style.textShadow = "none";
      e.currentTarget.style.transform = "scale(1)";
    }}
  >
    {plan.price}
  </span>
  <span
    style={{ fontSize: "0.9rem", opacity: 0.7, color: "#e0e0e0", transition: "all 0.3s ease", cursor: "pointer" }}
    onMouseOver={(e) => {
      e.currentTarget.style.color = "#ffae00";
      e.currentTarget.style.transform = "scale(1.05)";
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.color = "#e0e0e0";
      e.currentTarget.style.transform = "scale(1)";
    }}
  >
    {plan.period}
  </span>
</div>


              <ul style={{ listStyle: "none", padding: 0, marginBottom: "25px" }}>
  {plan.features.map((feature, i) => (
    <li
      key={i}
      style={{
        padding: "6px 0",
        fontSize: "0.9rem",
        opacity: 0.9,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        transition: "all 0.3s ease",
        cursor: "pointer"
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.color = plan.color;
        e.currentTarget.style.textShadow = `0 0 6px ${plan.color}90`;
        e.currentTarget.style.transform = "scale(1.03)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.color = "white";
        e.currentTarget.style.textShadow = "none";
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      <span style={{ color: plan.color, fontSize: "1rem", fontWeight: "bold" }}>✓</span>
      {feature}
    </li>
  ))}
</ul>


              <button
                onClick={() => handleSubscribe(plan)}
                disabled={isSubscribing}
                style={{
                  background: selectedPlan === plan.id && isSubscribing ? "#666" : `linear-gradient(45deg, ${plan.color}, ${plan.color}dd)`,
                  color: "white",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: "25px",
                  fontSize: "0.95rem",
                  fontWeight: "600",
                  cursor: isSubscribing ? "not-allowed" : "pointer",
                  width: "100%",
                  transition: "all 0.3s ease",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  boxShadow: `0 4px 15px ${plan.color}30`,
                  opacity: selectedPlan === plan.id && isSubscribing ? 0.7 : 1,
                }}
              >
                {selectedPlan === plan.id && isSubscribing ? "Processing..." : "Subscribe Now"}
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Yearly Plans */}
        <div style={{ textAlign: "center", marginBottom: "10px" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "600", color: "#ff6600" }}>
            Yearly Plans
          </h2>
          <p style={{ fontSize: "0.9rem", opacity: 0.7 }}>
            Save up to 17% with annual billing
          </p>
        </div>

        <motion.div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {yearlyPlans.map((plan) => (
            <motion.div
              key={plan.id}
              layout
              layoutTransition={{ type: "spring", stiffness: 80, damping: 15 }}
              variants={cardVariants}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
                borderRadius: "16px",
                padding: "25px 20px",
                width: "280px",
                textAlign: "center",
                border: "2px solid #00bfff",
                boxShadow: "0 8px 32px rgba(0,191,255,0.15)",
                backdropFilter: "blur(10px)",
                position: "relative",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "-10px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "linear-gradient(45deg, #ff6b6b, #ff4757)",
                  color: "white",
                  padding: "4px 12px",
                  borderRadius: "12px",
                  fontSize: "0.75rem",
                  fontWeight: "bold",
                }}
              >
                {plan.savings}
              </div>

              <h3
  style={{
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "15px",
    color: plan.color,
    transition: "all 0.3s ease",
    cursor: "pointer"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = "#ffae00";
    e.currentTarget.style.textShadow = "0 0 10px #ffae00";
    e.currentTarget.style.transform = "scale(1.05)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = plan.color;
    e.currentTarget.style.textShadow = "none";
    e.currentTarget.style.transform = "scale(1)";
  }}
>
  {plan.name}
</h3>


              <div style={{ marginBottom: "20px", display: "flex", alignItems: "baseline", justifyContent: "center", gap: "5px" }}>
  <span
    style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#00bfff", transition: "all 0.3s ease", cursor: "pointer" }}
    onMouseOver={(e) => {
      e.currentTarget.style.color = "#ffae00";
      e.currentTarget.style.textShadow = "0 0 8px #ffae00";
      e.currentTarget.style.transform = "scale(1.05)";
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.color = "#00bfff";
      e.currentTarget.style.textShadow = "none";
      e.currentTarget.style.transform = "scale(1)";
    }}
  >
    {plan.price}
  </span>
  <span
    style={{ fontSize: "0.9rem", opacity: 0.7, color: "#e0e0e0", transition: "all 0.3s ease", cursor: "pointer" }}
    onMouseOver={(e) => {
      e.currentTarget.style.color = "#ffae00";
      e.currentTarget.style.transform = "scale(1.05)";
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.color = "#e0e0e0";
      e.currentTarget.style.transform = "scale(1)";
    }}
  >
    {plan.period}
  </span>
</div>


             <ul style={{ listStyle: "none", padding: 0, marginBottom: "25px" }}>
  {plan.features.map((feature, i) => (
    <li
      key={i}
      style={{
        padding: "6px 0",
        fontSize: "0.9rem",
        opacity: 0.9,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        transition: "all 0.3s ease",
        cursor: "pointer"
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.color = plan.color;
        e.currentTarget.style.textShadow = `0 0 6px ${plan.color}90`;
        e.currentTarget.style.transform = "scale(1.03)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.color = "white";
        e.currentTarget.style.textShadow = "none";
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      <span style={{ color: plan.color, fontSize: "1rem", fontWeight: "bold" }}>✓</span>
      {feature}
    </li>
  ))}
</ul>


              <button
                onClick={() => handleSubscribe(plan)}
                disabled={isSubscribing}
                style={{
                  background: selectedPlan === plan.id && isSubscribing ? "#666" : `linear-gradient(45deg, ${plan.color}, ${plan.color}dd)`,
                  color: "white",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: "25px",
                  fontSize: "0.95rem",
                  fontWeight: "600",
                  cursor: isSubscribing ? "not-allowed" : "pointer",
                  width: "100%",
                  transition: "all 0.3s ease",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  boxShadow: `0 4px 15px ${plan.color}30`,
                  opacity: selectedPlan === plan.id && isSubscribing ? 0.7 : 1,
                }}
              >
                {selectedPlan === plan.id && isSubscribing ? "Processing..." : "Subscribe Now"}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div style={{ marginTop: "40px" }}>
        <button
          onClick={onComplete}
          style={{
            background: "transparent",
            color: "#00ff15",
            border: "2px solid #ff9100",
            padding: "12px 30px",
            borderRadius: "25px",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = "#29bd23";
            e.currentTarget.style.color = "white";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "#e6a494";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          Skip for Now
        </button>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        limit={3}
        style={{
          zIndex: 9999,
          top: "0px"
        }}
      />
    </div>
  );
}
