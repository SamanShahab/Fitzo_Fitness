import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LandingNavbar from "../components/LandingNavbar";
import HeroSection from "../components/HeroSection";
import SubscriptionPlans from "../components/SubscriptionPlans";
import BeforeAfter from "../components/BeforeAfter";
import Footer from "../components/Footer";
import "./landing-animations.css";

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

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.lp-section'));
    sections.forEach((el, i) => {
      el.style.setProperty('--d', `${i * 120}ms`);
    });

    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    sections.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      background: "#000",
      color: "white"
    }}>
      <div className="lp-section"><LandingNavbar /></div>
      <main style={{ flex: 1, overflowY: "auto", background: "#000" }}>
        <div className="lp-section"><HeroSection /></div>
        <div style={{
          margin: "0 auto",
          maxWidth: 1400,
          padding: "0 0 60px 0",
          background: "#000"
        }}>
          <section className="lp-section">
            <SubscriptionPlans onComplete={handleSubscriptionComplete} />
          </section>
          <section className="lp-section" style={{
          margin: "0 auto",
          maxWidth: 1400,
          padding: "10px 0 20px 0",
          borderRadius: "32px",
          boxShadow: "0 8px 40px 0 rgba(0,191,255,0.08)",
          background: "#000",
          marginBottom: 40,
        }}>
          <BeforeAfter />
        </section>
        <div className="lp-section"><Footer /></div>
        </div>
         
      </main>
     
    </div>
  );
}