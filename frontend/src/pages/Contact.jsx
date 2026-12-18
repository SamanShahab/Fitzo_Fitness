import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiClock, FiZap, FiSmile, FiUsers, FiMapPin, FiPhone, FiMail, FiGlobe } from "react-icons/fi";
import { MdLocalParking, MdDirectionsBus, MdVpnKey, MdWifi } from "react-icons/md";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import FitnessChatbot from "../Components/FitnessChatbot";
import img88 from "../assets/img88.png";
import img99 from "../assets/img99.png";
import img100 from "../assets/img100.png";
import bgImage from "../assets/bg.jfif";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const navigate = useNavigate();

  const heroImages = [img99, img100, img88];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (data.success) {
        toast.success('Message sent successfully! We\'ll get back to you soon.');
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        toast.error(data.error || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to send message. Please try again.');
    }
  };

  const faqs = [
    { question: "What are your business hours?", answer: "We're available Monday to Friday from 6:00 AM to 11:00 PM, and weekends from 7:00 AM to 9:00 PM." },
    { question: "Do you offer virtual training sessions?", answer: "Yes! We offer both in-person and virtual training sessions." },
    { question: "How do I cancel or reschedule my membership?", answer: "You can manage your membership through your online account or contact our support team." },
    { question: "What safety measures do you have in place?", answer: "We follow strict safety protocols including regular equipment sanitization and health checks." },
    { question: "Do you offer nutrition counseling?", answer: "Yes, we have certified nutritionists who provide personalized meal plans." }
  ];

  return (
    <div style={{ background: "#000000", color: "white", minHeight: "100vh" }}>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <style>{`
        @keyframes fadeInUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideIn{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:translateX(0)}}
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
        @keyframes rotate{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes scaleIn{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}
        @keyframes slideUp{from{transform:translateY(100px);opacity:0}to{transform:translateY(0);opacity:1}}
        @keyframes glow{0%,100%{box-shadow:0 0 20px rgba(255,136,0,0.3)}50%{box-shadow:0 0 40px rgba(255,136,0,0.6)}}
        @keyframes zoomPan{0%{transform:scale(1) translateX(0)}50%{transform:scale(1.1) translateX(-20px)}100%{transform:scale(1) translateX(0)}}
        @keyframes slideRight{from{transform:translateX(-100px);opacity:0}to{transform:translateX(0);opacity:1}}
        input:focus,textarea:focus{border-color:#ef4444 !important;outline:none;box-shadow:0 0 20px rgba(239,68,68,0.2)}
        .contact-card{position:relative;overflow:hidden}
        .contact-card::before{content:'';position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:linear-gradient(45deg,transparent,rgba(255,136,0,0.1),transparent);transform:rotate(45deg);transition:all 0.6s}
        .contact-card:hover::before{left:100%}
      `}</style>

      {/* Hero Section */}
      <section style={{ minHeight: "100vh", background: "#000000", display: "flex", alignItems: "center", padding: "0 4rem", position: "relative", overflow: "hidden" }}>
        {/* Static Background Image - Full Section */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <img src={bgImage} alt="Background" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.3)", animation: "zoomPan 20s ease-in-out infinite" }} />
        </div>
        
        {/* Slider Images - Right Side */}
        <div style={{ position: "absolute", right: 0, top: 0, width: "50%", height: "100%", zIndex: 0 }}>
          {heroImages.map((img, i) => (
            <div key={i} style={{ position: "absolute", inset: 0, opacity: i === heroIndex ? 1 : 0, transition: "opacity 1.5s ease-in-out" }}>
              <img src={img} alt={`Fitness ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.7)", animation: i === heroIndex ? "zoomPan 15s ease-in-out infinite" : "none" }} />
            </div>
          ))}
        </div>

        {/* Red Abstract Shape */}
        <div style={{ position: "absolute", left: "10%", top: "20%", width: "200px", height: "200px", background: "linear-gradient(135deg, #ef4444, #dc2626)", borderRadius: "50%", filter: "blur(60px)", opacity: 0.4, zIndex: 1 }} />
        <div style={{ position: "absolute", left: "5%", bottom: "30%", width: "100px", height: "100px", background: "#ef4444", transform: "rotate(45deg)", opacity: 0.3, zIndex: 1 }} />

        {/* X Icons */}
        <div style={{ position: "absolute", left: "15%", top: "15%", fontSize: "3rem", color: "rgba(239, 68, 68, 0.3)", fontWeight: "bold", zIndex: 1 }}>✕</div>
        <div style={{ position: "absolute", left: "8%", bottom: "20%", fontSize: "2rem", color: "rgba(239, 68, 68, 0.2)", fontWeight: "bold", zIndex: 1 }}>✕</div>

        {/* Social Icons - Right Side */}
        <div style={{ position: "absolute", right: "2rem", top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: "1.5rem", zIndex: 3 }}>
          {['f', 't', 'i'].map((icon, i) => (
            <div key={i} style={{ width: "45px", height: "45px", background: "rgba(255, 255, 255, 0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.3s", border: "1px solid rgba(255, 255, 255, 0.2)" }} onMouseEnter={(e) => { e.currentTarget.style.background = "#ef4444"; e.currentTarget.style.transform = "scale(1.1)"; }} onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"; e.currentTarget.style.transform = "scale(1)"; }}>
              <span style={{ color: "white", fontSize: "1.2rem", fontWeight: "bold" }}>{icon}</span>
            </div>
          ))}
        </div>

        {/* Content */}
        <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%", position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: "600px" }}>
            <p style={{ fontSize: "1.2rem", color: "rgba(255, 255, 255, 0.6)", marginBottom: "1rem", letterSpacing: "3px", fontWeight: "600" }}>READY, SET</p>
            
            <h1 style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)", fontWeight: "900", lineHeight: "1", marginBottom: "2rem", letterSpacing: "-3px" }}>
              <span style={{ color: "#ef4444" }}>CHALLENGE</span><br />
              <span style={{ color: "#ffffff" }}>YOUR LIMITS</span>
            </h1>

            <p style={{ fontSize: "1.1rem", lineHeight: "1.7", color: "rgba(255, 255, 255, 0.6)", marginBottom: "3rem", maxWidth: "500px" }}>
              Push beyond your boundaries and discover what you're truly capable of. Join our community of champions today.
            </p>

            <button onClick={() => navigate('/login')} style={{ background: "#ef4444", color: "white", border: "none", padding: "20px 50px", fontSize: "1.1rem", fontWeight: "700", borderRadius: "8px", cursor: "pointer", transition: "all 0.3s ease", letterSpacing: "1px", textTransform: "uppercase" }} onMouseEnter={(e) => { e.currentTarget.style.background = "#dc2626"; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 15px 40px rgba(239, 68, 68, 0.5)"; }} onMouseLeave={(e) => { e.currentTarget.style.background = "#ef4444"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>Join Now</button>
          </div>
        </div>

        {/* Slider Dots */}
        <div style={{ position: "absolute", bottom: "3rem", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "0.8rem", zIndex: 3 }}>
          {heroImages.map((_, i) => (
            <div key={i} onClick={() => setHeroIndex(i)} style={{ width: i === heroIndex ? "40px" : "12px", height: "12px", background: i === heroIndex ? "#ef4444" : "rgba(255, 255, 255, 0.3)", borderRadius: "6px", transition: "all 0.3s", cursor: "pointer" }} />
          ))}
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "6rem 2rem", maxWidth: "1400px", margin: "0 auto", background: "#000000" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2.5rem" }}>
          {[
            { value: "24/7", label: "Support Available", icon: <FiClock size={40} color="#ef4444" /> },
            { value: "15min", label: "Avg Response Time", icon: <FiZap size={40} color="#ef4444" /> },
            { value: "98%", label: "Satisfaction Rate", icon: <FiSmile size={40} color="#ef4444" /> },
            { value: "5000+", label: "Happy Members", icon: <FiUsers size={40} color="#ef4444" /> }
          ].map((stat, i) => (
            <div key={i} style={{ background: "rgba(239, 68, 68, 0.1)", padding: "2rem", borderRadius: "20px", border: "1px solid rgba(239, 68, 68, 0.3)", textAlign: "center", animation: `scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.1}s both`, transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)", position: "relative", overflow: "hidden" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-15px) scale(1.05)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(239,68,68,0.4)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ position: "absolute", width: "100px", height: "100px", background: "radial-gradient(circle, rgba(239,68,68,0.2) 0%, transparent 70%)", borderRadius: "50%", top: "-30px", right: "-30px", animation: "rotate 20s linear infinite" }} />
              <div style={{ marginBottom: "0.5rem" }}>{stat.icon}</div>
              <div style={{ fontSize: "2.2rem", fontWeight: "800", color: "#ef4444", marginBottom: "0.5rem" }}>{stat.value}</div>
              <div style={{ color: "#ffffff", fontSize: "0.95rem", fontWeight: "600" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Cards */}
      <section style={{ padding: "6rem 2rem", maxWidth: "1400px", margin: "0 auto", background: "#000000" }}>
        <div style={{ textAlign: "center", marginBottom: "5rem", animation: "fadeInUp 0.8s ease-out" }}>
          <span style={{ fontSize: "0.9rem", fontWeight: "700", color: "#ef4444", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "1rem", display: "inline-block" }}>Get In Touch</span>
          <h2 style={{ fontSize: "3.5rem", fontWeight: "900", color: "#ffffff", marginBottom: "1rem", lineHeight: "1.2" }}>
            Multiple Ways to Connect
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.2rem", maxWidth: "700px", margin: "0 auto", lineHeight: "1.8" }}>
            Choose your preferred method to get in touch with our expert team
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2.5rem" }}>
          {[
            { icon: <FiMapPin size={45} color="#ffffff" />, title: "Visit Our Studio", content: "123 Fitness Street, Health District", subtext: "Parking available" },
            { icon: <FiPhone size={45} color="#ffffff" />, title: "Call Us Directly", content: "+1 (555) 123-4567", subtext: "Mon-Fri: 6AM-11PM" },
            { icon: <FiMail size={45} color="#ffffff" />, title: "Email Support", content: "support@fitzofitness.com", subtext: "Responds within 2 hours" },
            { icon: <FiGlobe size={45} color="#ffffff" />, title: "Virtual Consultation", content: "Book Online Session", subtext: "Available worldwide" }
          ].map((item, i) => (
            <div key={i} className="contact-card" style={{ background: "linear-gradient(135deg, #1a1a1a, #000000)", padding: "2.5rem", borderRadius: "24px", border: "1px solid rgba(255, 255, 255, 0.1)", animation: `scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.1}s both`, transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)", cursor: "pointer", position: "relative" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-20px) scale(1.03)"; e.currentTarget.style.boxShadow = "0 30px 60px rgba(0,0,0,0.8)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ marginBottom: "1.5rem", display: "inline-block" }}>{item.icon}</div>
              <h3 style={{ fontSize: "1.5rem", color: "#ffffff", marginBottom: "1rem", fontWeight: "700" }}>{item.title}</h3>
              <p style={{ color: "#ffffff", fontSize: "1.2rem", fontWeight: "600", marginBottom: "0.5rem" }}>{item.content}</p>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem" }}>{item.subtext}</p>
              <div style={{ marginTop: "1rem", color: "#ffffff", fontWeight: "600", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>Learn More →</div>
            </div>
          ))}
        </div>
      </section>

      {/* Map & Form */}
      <section id="contact-form" style={{ padding: "8rem 2rem", maxWidth: "1400px", margin: "0 auto", background: "#000000" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
          
          {/* Map */}
          <div id="map" style={{ animation: "slideIn 0.8s ease-out" }}>
            <span style={{ fontSize: "0.9rem", fontWeight: "700", color: "#ef4444", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "1rem", display: "inline-block" }}>Location</span>
            <h2 style={{ fontSize: "3rem", color: "#ffffff", marginBottom: "2.5rem", fontWeight: "900", lineHeight: "1.2" }}>
              Find Our Location
            </h2>
            <div style={{ borderRadius: "30px", overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.4)", border: "1px solid rgba(239, 68, 68, 0.3)", height: "550px", position: "relative" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841374555634!2d-73.98823492346618!3d40.75797097138558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Fitzo Fitness Location"
              />
              <div style={{ position: "absolute", bottom: "2rem", left: "2rem", right: "2rem", background: "rgba(0, 0, 0, 0.85)", backdropFilter: "blur(20px)", padding: "1.5rem", borderRadius: "20px", border: "1px solid rgba(239, 68, 68, 0.3)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{ width: "50px", height: "50px", background: "linear-gradient(135deg, #ef4444, #dc2626)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}><FiMapPin size={24} color="#ffffff" /></div>
                  <div>
                    <h4 style={{ margin: "0 0 0.25rem 0", color: "white" }}>Fitzo Fitness HQ</h4>
                    <p style={{ margin: 0, color: "rgba(255,255,255,0.7)", fontSize: "0.9rem" }}>123 Fitness Street, Health District</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "1.5rem" }}>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" style={{ padding: "0.8rem 1.5rem", background: "rgba(239, 68, 68, 0.2)", border: "1px solid #ef4444", borderRadius: "12px", color: "#ef4444", textDecoration: "none", fontWeight: "600", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "0.5rem", transition: "transform 0.3s" }} onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"} onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}><FiGlobe size={18} /> Open in Maps</a>
                  <a href="#" style={{ padding: "0.8rem 1.5rem", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "12px", color: "white", textDecoration: "none", fontWeight: "600", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "0.5rem", transition: "transform 0.3s" }} onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"} onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}>→ Get Directions</a>
                </div>
              </div>
            </div>
            <div style={{ marginTop: "2rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "1rem" }}>
              {[
                { label: "Free Parking", icon: <MdLocalParking size={24} color="#ef4444" /> },
                { label: "Public Transport", icon: <MdDirectionsBus size={24} color="#ef4444" /> },
                { label: "24/7 Access", icon: <MdVpnKey size={24} color="#ef4444" /> },
                { label: "WiFi", icon: <MdWifi size={24} color="#ef4444" /> }
              ].map((facility, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.05)", padding: "1rem", borderRadius: "12px", display: "flex", alignItems: "center", gap: "0.5rem", border: "1px solid rgba(255,255,255,0.1)", transition: "transform 0.3s" }} onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"} onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}>
                  <span>{facility.icon}</span>
                  <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.8)" }}>{facility.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={{ animation: "slideIn 0.8s ease-out 0.2s both" }}>
            <span style={{ fontSize: "0.9rem", fontWeight: "700", color: "#ef4444", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "1rem", display: "inline-block" }}>Contact Form</span>
            <h2 style={{ fontSize: "3rem", color: "#ffffff", marginBottom: "0.5rem", fontWeight: "900", lineHeight: "1.2" }}>
              Send a Message
            </h2>
            <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: "3rem", fontSize: "1.1rem", lineHeight: "1.8" }}>
              Fill out the form below and our team will get back to you within 24 hours
            </p>

            <form onSubmit={handleSubmit} style={{ background: "rgba(239, 68, 68, 0.1)", padding: "3rem", borderRadius: "30px", border: "1px solid rgba(239, 68, 68, 0.3)", boxShadow: "0 30px 60px rgba(0,0,0,0.2)", position: "relative", overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "0.8rem", color: "rgba(255,255,255,0.9)", fontWeight: "600" }}>Your Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="John Doe" style={{ width: "100%", padding: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "12px", color: "white", fontSize: "1rem", boxSizing: "border-box" }} />
                </div>
                <div>
                  <label style={{ display: "block", marginBottom: "0.8rem", color: "rgba(255,255,255,0.9)", fontWeight: "600" }}>Email Address *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="john@example.com" style={{ width: "100%", padding: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "12px", color: "white", fontSize: "1rem", boxSizing: "border-box" }} />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "0.8rem", color: "rgba(255,255,255,0.9)", fontWeight: "600" }}>Phone Number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+1 (555) 000-0000" style={{ width: "100%", padding: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "12px", color: "white", fontSize: "1rem", boxSizing: "border-box" }} />
                </div>
                <div>
                  <label style={{ display: "block", marginBottom: "0.8rem", color: "rgba(255,255,255,0.9)", fontWeight: "600" }}>Subject *</label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleInputChange} required placeholder="How can we help?" style={{ width: "100%", padding: "1rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "12px", color: "white", fontSize: "1rem", boxSizing: "border-box" }} />
                </div>
              </div>

              <div style={{ marginBottom: "2.5rem" }}>
                <label style={{ display: "block", marginBottom: "0.8rem", color: "rgba(255,255,255,0.9)", fontWeight: "600" }}>Your Message *</label>
                <textarea name="message" value={formData.message} onChange={handleInputChange} required rows="6" placeholder="Tell us about your fitness goals..." style={{ width: "100%", padding: "1.2rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "12px", color: "white", fontSize: "1rem", resize: "vertical", boxSizing: "border-box", fontFamily: "inherit" }} />
              </div>

              <button type="submit" style={{ width: "100%", padding: "1.3rem", background: "linear-gradient(135deg, #ef4444, #dc2626)", border: "none", borderRadius: "12px", color: "white", fontSize: "1.1rem", fontWeight: "700", cursor: "pointer", boxShadow: "0 10px 30px rgba(239,68,68,0.4)", transition: "all 0.3s", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.03) translateY(-2px)"; e.currentTarget.style.background = "#ffffff"; e.currentTarget.style.color = "#ef4444"; e.currentTarget.style.boxShadow = "0 15px 40px rgba(239,68,68,0.5)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1) translateY(0)"; e.currentTarget.style.background = "linear-gradient(135deg, #ef4444, #dc2626)"; e.currentTarget.style.color = "#ffffff"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(239,68,68,0.4)"; }}>
                <FiMail size={20} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "8rem 2rem", maxWidth: "1200px", margin: "0 auto", background: "#000000" }}>
        <div style={{ textAlign: "center", marginBottom: "5rem", animation: "fadeInUp 0.8s ease-out" }}>
          <span style={{ fontSize: "0.9rem", fontWeight: "700", color: "#ef4444", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "1rem", display: "inline-block" }}>FAQ</span>
          <h2 style={{ fontSize: "3.5rem", fontWeight: "900", color: "#ffffff", marginBottom: "1rem", lineHeight: "1.2" }}>
            Common Questions Answered
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.2rem", maxWidth: "700px", margin: "0 auto", lineHeight: "1.8" }}>
            Find answers to frequently asked questions about our services
          </p>
        </div>

        <div>
          {faqs.map((faq, index) => (
            <div key={index} style={{ background: "rgba(239, 68, 68, 0.1)", borderRadius: "20px", marginBottom: "1rem", border: "1px solid rgba(239, 68, 68, 0.3)", animation: `slideUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s both`, transition: "all 0.3s" }} onMouseEnter={(e) => e.currentTarget.style.transform = "translateX(10px)"} onMouseLeave={(e) => e.currentTarget.style.transform = "translateX(0)"}>
              <button onClick={() => setActiveFAQ(activeFAQ === index ? null : index)} style={{ width: "100%", padding: "1.8rem 2rem", background: "transparent", border: "none", color: "white", fontSize: "1.1rem", fontWeight: "600", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", transition: "background 0.3s" }} onMouseEnter={(e) => e.currentTarget.style.background = "rgba(239, 68, 68, 0.2)"} onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                <span>{faq.question}</span>
                <div style={{ width: "30px", height: "30px", background: activeFAQ === index ? "#ef4444" : "rgba(255,255,255,0.1)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s", transform: activeFAQ === index ? "rotate(180deg)" : "rotate(0)" }}>
                  ▼
                </div>
              </button>
              <div style={{ height: activeFAQ === index ? "auto" : 0, opacity: activeFAQ === index ? 1 : 0, overflow: "hidden", transition: "all 0.3s" }}>
                <div style={{ padding: "0 2rem 2rem 2rem", color: "rgba(255,255,255,0.7)", lineHeight: "1.6" }}>
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <FitnessChatbot />
    </div>
  );
}
