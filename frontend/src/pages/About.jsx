import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiUser, FiGlobe, FiHome, FiAward, FiUsers, FiTrendingUp, FiBook } from "react-icons/fi";
import { IoNutritionOutline } from "react-icons/io5";
import { MdOutlineGroups } from "react-icons/md";
import { GiHealthNormal } from "react-icons/gi";
import { BsQuote } from "react-icons/bs";
import FitnessChatbot from "../Components/FitnessChatbot";
import img5 from "../assets/img5.png";
import img6 from "../assets/img6.png";
import img7 from "../assets/img7.png";

export default function About() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);
  const navigate = useNavigate();
  
  const videos = [
    "https://www.youtube.com/embed/UBMk30rjy0o",
    "https://www.youtube.com/embed/ml6cT4AZdqI",
    "https://www.youtube.com/embed/IT94xC35u6k"
  ];

  const heroImages = [img5, img6, img7];

  useEffect(() => {
    const t = setInterval(() => setHeroIndex((h) => (h + 1) % heroImages.length), 7000);
    return () => clearInterval(t);
  }, [heroImages.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentVideoIndex((prev) => (prev + 1) % videos.length);
    }, 12000);
    return () => clearInterval(timer);
  }, [videos.length]);

  return (
    <div style={{ background: "#000000", color: "white", minHeight: "100vh", overflow: "hidden" }}>
      <style>{`
        .hero-control{width:44px;height:44px;border-radius:44px;border:none;background:rgba(0,0,0,0.4);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.3s}
        .hero-control:hover{background:rgba(239,68,68,0.8);transform:scale(1.1)}
        .hero-dot{width:8px;height:8px;border-radius:8px;background:rgba(255,255,255,0.5);border:none;transition:all .32s;cursor:pointer}
        .hero-dot:hover{background:rgba(239,68,68,0.8);transform:scale(1.2)}
        .hero-dot.active{width:28px;background:#ef4444}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideInLeft{from{opacity:0;transform:translateX(-50px)}to{opacity:1;transform:translateX(0)}}
        @keyframes slideInRight{from{opacity:0;transform:translateX(50px)}to{opacity:1;transform:translateX(0)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
        @keyframes rotate{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes pulse{0%,100%{transform:scale(1);opacity:0.5}50%{transform:scale(1.5);opacity:0}}
        @keyframes gradientShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes glow{0%,100%{box-shadow:0 0 20px rgba(255,136,0,0.3)}50%{box-shadow:0 0 40px rgba(255,136,0,0.6),0 0 60px rgba(156,39,176,0.4)}}
        @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes scaleIn{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}
        @keyframes rotateY3D{from{transform:perspective(1000px) rotateY(90deg);opacity:0}to{transform:perspective(1000px) rotateY(0);opacity:1}}
        @keyframes floatParticle{0%,100%{transform:translate(0,0)}25%{transform:translate(20px,-20px)}50%{transform:translate(-15px,15px)}75%{transform:translate(15px,-10px)}}
        @keyframes slideUp{from{transform:translateY(30px);opacity:0}to{transform:translateY(0);opacity:1}}
        @keyframes cardFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        .img-3d{transform-style:preserve-3d;perspective:1000px}
        .img-3d:hover{transform:perspective(1000px) rotateY(5deg) rotateX(5deg) !important}
        .service-card{position:relative;overflow:hidden;transform-style:preserve-3d}
        .service-card::before{content:'';position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:linear-gradient(45deg,transparent,rgba(239,68,68,0.3),transparent);transform:rotate(45deg);transition:all 0.6s}
        .service-card:hover::before{left:100%}
        .service-card::after{content:'';position:absolute;inset:0;background:radial-gradient(circle at center,rgba(239,68,68,0.1),transparent);opacity:0;transition:opacity 0.4s}
        .service-card:hover::after{opacity:1}
        @media (max-width: 640px){.hero-control{width:36px;height:36px}.hero-dot{width:6px;height:6px}.hero-dot.active{width:18px}}
        @media (max-width: 768px){section > div[style*="gridTemplateColumns: 1fr 1fr"]{grid-template-columns:1fr !important}}
      `}</style>

      {/* Hero Section */}
      <section style={{ minHeight: "100vh", background: "#000000", display: "flex", alignItems: "center", padding: "0", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "55% 45%", gap: "2rem", alignItems: "center", position: "relative", zIndex: 2 }}>
          
          {/* Left Side - Image */}
          <div style={{ position: "relative", height: "110vh", minHeight: "700px", width: "100%", marginLeft: "0" }}>
            {heroImages.map((src, i) => (
              <div key={i} style={{ position: "absolute", inset: 0, opacity: i === heroIndex ? 1 : 0, transform: i === heroIndex ? "scale(1)" : "scale(1.05)", transition: "opacity 2s ease-in-out, transform 2s ease-in-out" }}>
                <img src={src} alt={`Fitness ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", filter: "brightness(0.9) contrast(1.2)" }} />
              </div>
            ))}
          </div>

          {/* Right Side - Text */}
          <div style={{ paddingRight: "4rem" }}>
            <p style={{ fontSize: "1rem", lineHeight: "1.8", color: "rgba(255, 255, 255, 0.7)", marginBottom: "2rem", maxWidth: "600px" }}>
              Select your location and explore our world-class gym facilities, expert trainers, and comprehensive fitness programs designed to help you achieve your goals.
            </p>

            <h1 style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)", fontWeight: "900", lineHeight: "1", color: "#ffffff", letterSpacing: "-3px", textTransform: "uppercase", marginBottom: "3rem" }}>
              DISCOVER YOUR<br />PERFECT GYM<br />EXPERIENCE!
            </h1>

            <div style={{ display: "flex", gap: "1rem" }}>
              <button onClick={() => navigate('/login')} style={{ background: "#ef4444", color: "white", border: "none", padding: "18px 40px", fontSize: "1rem", fontWeight: "600", borderRadius: "8px", cursor: "pointer", transition: "all 0.3s ease" }} onMouseEnter={(e) => { e.currentTarget.style.background = "#dc2626"; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(239, 68, 68, 0.4)"; }} onMouseLeave={(e) => { e.currentTarget.style.background = "#ef4444"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>Get Started</button>
              <a href="#story" onClick={(e) => { e.preventDefault(); navigate('/login'); }} style={{ background: "transparent", color: "white", border: "2px solid white", padding: "18px 40px", fontSize: "1rem", fontWeight: "600", borderRadius: "8px", cursor: "pointer", transition: "all 0.3s ease", textDecoration: "none", display: "inline-block" }} onMouseEnter={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "#000"; e.currentTarget.style.transform = "translateY(-3px)"; }} onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "white"; e.currentTarget.style.transform = "translateY(0)"; }}>Learn More</a>
            </div>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", zIndex: 3, display: "flex", gap: 10 }}>
          {heroImages.length > 1 && heroImages.map((_, i) => (
            <button key={i} onClick={() => setHeroIndex(i)} className={"hero-dot" + (heroIndex === i ? " active" : "")} />
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section id="story" style={{ padding: "8rem 2rem", maxWidth: "1400px", margin: "0 auto", position: "relative", overflow: "hidden", background: "#000000" }}>
        <div style={{ position: "absolute", width: "800px", height: "800px", background: "radial-gradient(circle, rgba(156,39,176,0.08) 0%, transparent 70%)", borderRadius: "50%", top: "-300px", right: "-200px", filter: "blur(40px)", pointerEvents: "none", animation: "float 15s ease-in-out infinite" }} />
        <div style={{ position: "absolute", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(255,136,0,0.06) 0%, transparent 70%)", borderRadius: "50%", bottom: "-200px", left: "-100px", filter: "blur(30px)", pointerEvents: "none", animation: "float 12s ease-in-out infinite reverse" }} />
        <div style={{ textAlign: "center", marginBottom: "5rem", animation: "fadeInUp 0.8s ease-out" }}>
          <h2 style={{
            fontSize: "4rem",
            fontWeight: "900",
            margin: 0,
            color: "#ffffff"
          }}>Our Story</h2>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.2rem", lineHeight: 1.6, marginTop: "2rem", maxWidth: "600px", margin: "2rem auto 0" }}>
            From vision to reality – a journey of transformation, innovation, and community
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
          <div style={{ animation: "slideInLeft 0.8s ease-out" }}>
            <div style={{
              background: "linear-gradient(135deg, rgba(10,10,10,0.9), rgba(20,20,20,0.9))",
              padding: "3rem",
              borderRadius: "30px",
              border: "1px solid rgba(239,68,68,0.2)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), inset 0 1px 0 0 rgba(255,255,255,0.1)",
              transition: "transform 0.3s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-10px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
              <h3 style={{ fontSize: "2rem", color: "#ef4444", marginBottom: "1.5rem", fontWeight: "700" }}>Our Beginning</h3>
              <p style={{ color: "rgba(255,255,255,0.9)", lineHeight: 1.8, fontSize: "1.1rem", marginBottom: "2rem" }}>
                In 2010, two fitness enthusiasts with a dream transformed a small garage into what would become Fitzo Fitness. 
                We started with a simple belief: fitness should be accessible, empowering, and transformative for everyone.
              </p>
              <h3 style={{ fontSize: "2rem", color: "#ef4444", marginBottom: "1.5rem", fontWeight: "700" }}>Our Mission</h3>
              <p style={{ color: "rgba(255,255,255,0.9)", lineHeight: 1.8, fontSize: "1.1rem" }}>
                To revolutionize fitness by combining cutting-edge science with personalized coaching, 
                creating a community where every member feels supported, motivated, and empowered to achieve their best self.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginTop: "2rem" }}>
              {[
                { value: "15+", label: "Years Excellence", color: "#ef4444" },
                { value: "5000+", label: "Members", color: "#dc2626" }
              ].map((stat, i) => (
                <div key={i} style={{
                  background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}10)`,
                  padding: "1.5rem",
                  borderRadius: "20px",
                  border: `1px solid ${stat.color}30`,
                  textAlign: "center",
                  backdropFilter: "blur(10px)",
                  transition: "transform 0.3s",
                  animation: `fadeInUp 0.8s ease-out ${0.6 + i * 0.1}s both`
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px) scale(1.05)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0) scale(1)"}>
                  <div style={{ fontSize: "2.5rem", fontWeight: "800", color: stat.color, lineHeight: 1 }}>{stat.value}</div>
                  <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.9rem", marginTop: "0.5rem" }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: "relative", animation: "slideInRight 0.8s ease-out" }}>
            <div style={{ position: "relative", height: "500px" }}>
              <div style={{
                position: "absolute",
                width: "70%",
                height: "70%",
                left: "15%",
                top: "15%",
                backgroundImage: "url(https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&auto=format&fit=crop&q=60)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: "25px",
                transformStyle: "preserve-3d",
                transform: "perspective(1000px)",
                boxShadow: "0 30px 60px rgba(255,136,0,0.2)",
                border: "2px solid rgba(255,136,0,0.3)",
                transition: "transform 0.3s",
                animation: "rotateIn 1s cubic-bezier(0.34, 1.56, 0.64, 1) both"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "perspective(1000px) rotateY(5deg) rotateX(5deg)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "perspective(1000px) rotateY(0) rotateX(0)"} />
              
              <div style={{
                position: "absolute",
                width: "40%",
                height: "40%",
                left: "0",
                top: "60%",
                backgroundImage: "url(https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?w=500&auto=format&fit=crop&q=60)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: "15px",
                transform: "rotate(-5deg)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                border: "1px solid rgba(156,39,176,0.3)",
                transition: "transform 0.3s",
                animation: "slideInLeft 0.8s ease-out 0.3s both"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "rotate(-5deg) translate(-10px, -10px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "rotate(-5deg) translate(0, 0)"} />
              
              <div style={{
                position: "absolute",
                width: "35%",
                height: "35%",
                right: "0",
                top: "10%",
                backgroundImage: "url(https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=600&q=80)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: "15px",
                transform: "rotate(5deg)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                border: "1px solid rgba(255,136,0,0.3)",
                transition: "transform 0.3s",
                animation: "slideInRight 0.8s ease-out 0.4s both"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "rotate(5deg) translate(10px, -10px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "rotate(5deg) translate(0, 0)"} />
              
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    width: "30px",
                    height: "30px",
                    background: i === 0 ? "#ff8800" : i === 1 ? "#9c27b0" : "#ffae00",
                    borderRadius: "50%",
                    filter: "blur(5px)",
                    opacity: 0.3,
                    left: `${20 + i * 20}%`,
                    top: `${20 + i * 15}%`,
                    animation: `float ${4 + i}s ease-in-out infinite`
                  }}
                />
              ))}
            </div>
            
            <div style={{
              position: "absolute",
              bottom: "-40px",
              right: "0",
              background: "linear-gradient(135deg, rgba(255,136,0,0.15), rgba(156,39,176,0.15))",
              padding: "1.5rem",
              borderRadius: "20px",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,136,0,0.2)",
              maxWidth: "300px",
              transform: "rotate(2deg)",
              animation: "scaleIn 0.5s ease-out 0.6s both"
            }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem", animation: "float 3s ease-in-out infinite", color: "#ef4444" }}>
                <BsQuote size={32} />
              </div>
              <p style={{ color: "rgba(255,255,255,0.9)", fontStyle: "italic", margin: 0, fontSize: "0.95rem" }}>
                "Fitness isn't about being better than someone else. It's about being better than you used to be."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: "6rem 2rem", background: "#000000" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem", animation: "fadeInUp 0.8s ease-out" }}>
          <span style={{ fontSize: "0.95rem", fontWeight: "700", color: "#ef4444", letterSpacing: "2px", textTransform: "uppercase" }}>What We Offer</span>
          <h2 style={{
            fontSize: "3rem",
            marginTop: "1rem",
            color: "#ffffff",
            fontWeight: "900"
          }}>Premium Services</h2>
        </div>

        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2.5rem"
        }}>
          {[
            { title: "Personal Training", desc: "One-on-one customized fitness coaching tailored to your goals.", icon: <FiUser size={40} color="#ef4444" /> },
            { title: "Online Coaching", desc: "Train anywhere with expert guidance and personalized plans.", icon: <FiGlobe size={40} color="#ef4444" /> },
            { title: "Nutrition Plans", desc: "Personalized diet plans crafted for optimal results.", icon: <IoNutritionOutline size={40} color="#ef4444" /> },
            { title: "Group Classes", desc: "High-energy workouts in a motivating community environment.", icon: <MdOutlineGroups size={40} color="#ef4444" /> },
            { title: "Home Workouts", desc: "Effective exercises you can do from the comfort of your home.", icon: <FiHome size={40} color="#ef4444" /> },
            { title: "Recovery & Rehab", desc: "Injury prevention and recovery programs for your health.", icon: <GiHealthNormal size={40} color="#ef4444" /> }
          ].map((service, index) => (
            <div
              key={index}
              className="service-card"
              style={{
                background: "linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.1))",
                padding: "2.5rem",
                borderRadius: "20px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                position: "relative",
                overflow: "hidden",
                animation: `slideUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.15}s both`,
                transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                backdropFilter: "blur(10px)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-20px) scale(1.05) rotateY(5deg)";
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(239, 68, 68, 0.3), rgba(220, 38, 38, 0.25))";
                e.currentTarget.style.boxShadow = "0 35px 70px rgba(239,68,68,0.5)";
                e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1) rotateY(0)";
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.1))";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)";
                e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.3)";
              }}
            >
              <div style={{ marginBottom: "1rem", transition: "transform 0.4s", display: "inline-block" }} onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.2) rotate(10deg)"} onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1) rotate(0)"}>{service.icon}</div>
              <h3 style={{ color: "#ffffff", marginBottom: "0.8rem", fontSize: "1.3rem", fontWeight: "700", transition: "color 0.3s" }}>{service.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.95)", lineHeight: "1.7", fontSize: "1rem", transition: "color 0.3s" }}>{service.desc}</p>
              <div style={{ height: "2px", background: "#ef4444", marginTop: "1.5rem", transition: "width 0.4s", width: "0" }} ref={(el) => el && (el.parentElement.onmouseenter = () => el.style.width = "100%", el.parentElement.onmouseleave = () => el.style.width = "0")} />
            </div>
          ))}
        </div>
      </section>

      {/* Trainers */}
      <section style={{ padding: "6rem 2rem", background: "#000000" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem", animation: "fadeInUp 0.8s ease-out" }}>
          <span style={{ fontSize: "0.95rem", fontWeight: "700", color: "#ef4444", letterSpacing: "2px", textTransform: "uppercase" }}>Expert Team</span>
          <h2 style={{
            fontSize: "3rem",
            marginTop: "1rem",
            color: "#ffffff",
            fontWeight: "900"
          }}>Meet Our Trainers</h2>
        </div>

        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2.5rem"
        }}>
          {[
            { name: "Sarah Khan", role: "Certified Personal Trainer", img: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=500&auto=format&fit=crop&q=60", specialty: "Strength Training" },
            { name: "Ali Ahmed", role: "Strength & Conditioning Coach", img: "https://images.unsplash.com/photo-1704223523169-52feeed90365?w=500&auto=format&fit=crop&q=60", specialty: "Cardio & Conditioning" },
            { name: "Ayesha Noor", role: "Yoga & Wellness Coach", img: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3", specialty: "Flexibility & Recovery" }
          ].map((trainer, index) => (
            <div
              key={index}
              style={{
                background: "linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(96, 165, 250, 0.1))",
                borderRadius: "24px",
                overflow: "hidden",
                boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
                border: "1px solid rgba(59, 130, 246, 0.15)",
                animation: `scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.15}s both`,
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-20px) scale(1.03)";
                e.currentTarget.style.boxShadow = "0 35px 70px rgba(59,130,246,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "0 25px 50px rgba(0,0,0,0.4)";
              }}
            >
              <div style={{ overflow: "hidden", height: "300px" }}>
                <img 
                  src={trainer.img} 
                  alt={trainer.name} 
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)" }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.15) rotate(2deg)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1) rotate(0)"}
                />
              </div>
              <div style={{ padding: "2rem" }}>
                <h3 style={{ margin: 0, color: "#ef4444", fontSize: "1.3rem", fontWeight: "700" }}>{trainer.name}</h3>
                <p style={{ marginTop: "0.5rem", color: "#ffffff", fontWeight: "600", fontSize: "0.95rem" }}>{trainer.role}</p>
                <p style={{ marginTop: "0.8rem", color: "rgba(255,255,255,0.75)", lineHeight: "1.6" }}>Specializes in {trainer.specialty}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section style={{ padding: "6rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem", animation: "fadeInUp 0.8s ease-out" }}>
          <span style={{ fontSize: "0.95rem", fontWeight: "700", color: "#ef4444", letterSpacing: "2px", textTransform: "uppercase" }}>Our Facilities</span>
          <h2 style={{
            fontSize: "3rem",
            marginTop: "1rem",
            color: "#ffffff",
            fontWeight: "900"
          }}>Gym Gallery</h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "2rem"
        }}>
          {[
            "https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
            "https://images.unsplash.com/photo-1576678927484-cc907957088c",
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
            "https://images.unsplash.com/photo-1593079831268-3381b0db4a77",
            "https://plus.unsplash.com/premium_photo-1663050901483-ee8703cc8372?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1549576490-b0b4831ef60a",
            "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&auto=format&fit=crop&q=60",
            "https://media.istockphoto.com/id/1349918931/photo/group-of-athletes-exercising-on-treadmills-in-a-gym.jpg?s=612x612&w=0&k=20&c=VbL16dbj2-cyVW5S_ofC7lFGCM3fao8bhJeqJF58wFE="
          ].map((img, index) => (
            <div
              key={index}
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 20px 45px rgba(0,0,0,0.5)",
                border: "1px solid rgba(59, 130, 246, 0.15)",
                height: "250px",
                cursor: "pointer",
                animation: `fadeInUp 0.8s ease-out ${index * 0.1}s both`,
                transition: "transform 0.3s"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.08) translateY(-10px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1) translateY(0)"}
            >
              <img
                src={img}
                alt="Gym"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.3s" }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.15)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section style={{ padding: "6rem 2rem", background: "#000000" }}>
        <div style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "2.5rem",
          textAlign: "center"
        }}>
          {[
            { number: "10+", label: "Years Experience", icon: <FiAward size={40} color="#ffffff" /> },
            { number: "5,000+", label: "Happy Clients", icon: <FiUsers size={40} color="#ffffff" /> },
            { number: "50+", label: "Certified Trainers", icon: <FiUser size={40} color="#ffffff" /> },
            { number: "100+", label: "Programs", icon: <FiBook size={40} color="#ffffff" /> }
          ].map((item, index) => (
            <div
              key={index}
              style={{
                background: "rgba(239, 68, 68, 0.2)",
                padding: "2.5rem 1.5rem",
                borderRadius: "20px",
                boxShadow: "0 20px 45px rgba(0,0,0,0.4)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                position: "relative",
                overflow: "hidden",
                animation: `rotateIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.15}s both`,
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-15px) scale(1.08)";
                e.currentTarget.style.boxShadow = "0 30px 60px rgba(239,68,68,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "0 20px 45px rgba(0,0,0,0.4)";
              }}
            >
              <div style={{ marginBottom: "1rem", animation: "bounce 2s ease-in-out infinite" }}>{item.icon}</div>
              <h3 style={{ fontSize: "2.5rem", margin: 0, color: "#ffffff", fontWeight: "900" }}>{item.number}</h3>
              <p style={{ marginTop: "0.5rem", color: "#ffffff", fontSize: "1rem" }}>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "6rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem", animation: "fadeInUp 0.8s ease-out" }}>
          <span style={{ fontSize: "0.95rem", fontWeight: "700", color: "#ef4444", letterSpacing: "2px", textTransform: "uppercase" }}>Success Stories</span>
          <h2 style={{
            fontSize: "3rem",
            marginTop: "1rem",
            color: "#ffffff",
            fontWeight: "900"
          }}>What Our Clients Say</h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2.5rem"
        }}>
          {[
            { name: "Ahmed Raza", review: "Fitzo Fitness changed my life! I lost 12kg and gained confidence. The trainers are supportive and the results speak for themselves.", rating: 5 },
            { name: "Sara Malik", review: "The trainers are amazing and the workouts are fun and effective. I never thought fitness could be this enjoyable and sustainable.", rating: 5 },
            { name: "Usman Ali", review: "Best fitness platform I've ever used. Highly recommended! The personalized approach really makes the difference in achieving goals.", rating: 5 }
          ].map((testi, index) => (
            <div
              key={index}
              style={{
                background: "linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(96, 165, 250, 0.1))",
                padding: "2.5rem",
                borderRadius: "20px",
                boxShadow: "0 20px 45px rgba(0,0,0,0.4)",
                border: "1px solid rgba(59, 130, 246, 0.15)",
                animation: `fadeInUp 0.8s ease-out ${index * 0.2}s both`,
                transition: "transform 0.3s"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-10px) scale(1.02)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0) scale(1)"}
            >
              <div style={{ display: "flex", gap: "0.3rem", marginBottom: "1rem" }}>
                {[...Array(testi.rating)].map((_, i) => (
                  <span key={i} style={{ fontSize: "1.2rem" }}>⭐</span>
                ))}
              </div>
              <p style={{ fontStyle: "italic", color: "rgba(255,255,255,0.85)", lineHeight: "1.8", marginBottom: "1.5rem" }}>
                "{testi.review}"
              </p>
              <h4 style={{ marginTop: "1rem", color: "#ef4444", fontWeight: "700" }}>— {testi.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Video Slider */}
      <section style={{ padding: "6rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem", animation: "fadeInUp 0.8s ease-out" }}>
          <span style={{ fontSize: "0.95rem", fontWeight: "700", color: "#ef4444", letterSpacing: "2px", textTransform: "uppercase" }}>Inspiration</span>
          <h2 style={{
            fontSize: "3rem",
            marginTop: "1rem",
            color: "#ffffff",
            fontWeight: "900"
          }}>Workout Videos</h2>
        </div>

        <div style={{
          position: "relative",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: "0 30px 60px rgba(59, 130, 246, 0.2)",
          border: "1px solid rgba(59, 130, 246, 0.15)",
          aspectRatio: "16/9",
          marginBottom: "3rem",
          background: "#000",
          animation: "fadeInUp 0.8s ease-out"
        }}>
          <div style={{ width: "100%", height: "100%", opacity: 1, transition: "opacity 0.6s" }}>
            <iframe
              width="100%"
              height="100%"
              src={videos[currentVideoIndex]}
              title="Workout Video"
              frameBorder="0"
              allowFullScreen
              style={{ display: "block" }}
            ></iframe>
          </div>

          <button
            onClick={() => setCurrentVideoIndex((prev) => (prev - 1 + videos.length) % videos.length)}
            style={{
              position: "absolute",
              left: "1rem",
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(239, 68, 68, 0.8)",
              border: "none",
              color: "white",
              width: "45px",
              height: "45px",
              borderRadius: "50%",
              cursor: "pointer",
              fontSize: "1.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10,
              backdropFilter: "blur(10px)",
              transition: "transform 0.3s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-50%) scale(1.1)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(-50%) scale(1)"}
          >
            ❮
          </button>

          <button
            onClick={() => setCurrentVideoIndex((prev) => (prev + 1) % videos.length)}
            style={{
              position: "absolute",
              right: "1rem",
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(239, 68, 68, 0.8)",
              border: "none",
              color: "white",
              width: "45px",
              height: "45px",
              borderRadius: "50%",
              cursor: "pointer",
              fontSize: "1.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10,
              backdropFilter: "blur(10px)",
              transition: "transform 0.3s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-50%) scale(1.1)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(-50%) scale(1)"}
          >
            ❯
          </button>

          <div style={{
            position: "absolute",
            bottom: "1rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "0.5rem",
            zIndex: 10
          }}>
            {videos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentVideoIndex(index)}
                style={{
                  width: currentVideoIndex === index ? "30px" : "10px",
                  height: "10px",
                  borderRadius: "5px",
                  background: currentVideoIndex === index ? "#3b82f6" : "rgba(255, 255, 255, 0.5)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
              />
            ))}
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem"
        }}>
          {videos.map((video, index) => (
            <div
              key={index}
              onClick={() => setCurrentVideoIndex(index)}
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 15px 40px rgba(0,0,0,0.4)",
                cursor: "pointer",
                border: currentVideoIndex === index ? "2px solid #3b82f6" : "none",
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                transition: "transform 0.3s"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05) translateY(-5px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1) translateY(0)"}
            >
              <iframe
                width="100%"
                height="180"
                src={video}
                title="Workout Video"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "7rem 2rem",
        textAlign: "center",
        background: "linear-gradient(135deg, #ef4444, #000000)",
        position: "relative",
        overflow: "hidden"
      }}>
        <h2 style={{
          fontSize: "3rem",
          marginBottom: "1.5rem",
          color: "white",
          fontWeight: "900",
          position: "relative",
          zIndex: 2,
          animation: "fadeInUp 0.8s ease-out"
        }}>
          Ready to Transform Your Life?
        </h2>

        <p style={{
          maxWidth: "600px",
          margin: "0 auto 2.5rem",
          color: "rgba(255,255,255,0.95)",
          fontSize: "1.2rem",
          lineHeight: "1.8",
          position: "relative",
          zIndex: 2,
          animation: "fadeInUp 0.8s ease-out 0.2s both"
        }}>
          Join Fitzo Fitness today and start your journey toward a healthier, stronger, and happier you. Let's achieve your goals together!
        </p>

        <a
          href="/login"
          onClick={(e) => { e.preventDefault(); navigate('/login'); }}
          style={{
            display: "inline-block",
            padding: "1rem 3rem",
            borderRadius: "50px",
            background: "white",
            color: "#ef4444",
            fontWeight: "700",
            textDecoration: "none",
            boxShadow: "0 15px 35px rgba(0,0,0,0.3)",
            cursor: "pointer",
            fontSize: "1.05rem",
            position: "relative",
            zIndex: 2,
            transition: "transform 0.3s",
            animation: "fadeInUp 0.8s ease-out 0.4s both"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.08) translateY(-3px)";
            e.currentTarget.style.background = "#000000";
            e.currentTarget.style.color = "#ffffff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1) translateY(0)";
            e.currentTarget.style.background = "white";
            e.currentTarget.style.color = "#ef4444";
          }}
        >
          Join Now
        </a>
      </section>
      <FitnessChatbot />
    </div>
  );
}
