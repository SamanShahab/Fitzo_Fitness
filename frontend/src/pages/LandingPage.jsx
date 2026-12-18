import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "../Components/HeroSection";
import SubscriptionPlans from "../Components/SubscriptionPlans";
import BeforeAfter from "../Components/BeforeAfter";
import FitnessChatbot from "../Components/FitnessChatbot";

export default function LandingPage() {
  const [showBeforeAfter, setShowBeforeAfter] = useState(false);
  const [selectedSubscriptionPlan, setSelectedSubscriptionPlan] = useState(null);
  const navigate = useNavigate();

  const handleSubscriptionComplete = (plan) => {
    setSelectedSubscriptionPlan(plan);
    localStorage.setItem('selectedSubscriptionPlan', JSON.stringify(plan));
    setShowBeforeAfter(true);
  };

  const handleBeforeAfterComplete = () => {
    setShowBeforeAfter(false);
    navigate('/register');
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      background: "#000",
      color: "white"
    }}>
      <main style={{ flex: 1, overflowY: "auto", background: "#000" }}>
        <HeroSection />
        <SubscriptionPlans onComplete={handleSubscriptionComplete} />
        <BeforeAfter onComplete={handleBeforeAfterComplete} />
      </main>
      <FitnessChatbot />
    </div>
  );
}
