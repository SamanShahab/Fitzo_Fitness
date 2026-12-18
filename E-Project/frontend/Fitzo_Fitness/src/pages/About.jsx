import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import LandingNavbar from "../components/LandingNavbar";
import Footer from "../components/Footer";

export default function About() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  
  const videos = [
    "https://www.youtube.com/embed/UBMk30rjy0o",
    "https://www.youtube.com/embed/ml6cT4AZdqI",
    "https://www.youtube.com/embed/IT94xC35u6k"
  ];

  // Hero background images for slider
  const heroImages = [
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1650&q=80",
    "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1650&q=80",
    "https://media.istockphoto.com/id/2201025242/photo/determined-black-sportswoman-running-on-treadmill-in-a-gym.jpg?s=612x612&w=0&k=20&c=LcW5NIqIMDl1ckSJHgVd-OkWo9ZjkGUkvDnwE0HP3Ss="
  ];
  const [heroIndex, setHeroIndex] = useState(0);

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div style={{ background: "#0a0a0a", color: "white", minHeight: "100vh", overflow: "hidden" }}>
      <style>{`
        .hero-control{width:44px;height:44px;border-radius:44px;border:none;background:rgba(0,0,0,0.4);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}
        .hero-dot{width:8px;height:8px;border-radius:8px;background:rgba(255,255,255,0.5);border:none;transition:all .32s}
        .hero-dot.active{width:28px;background:#ff8800}
        @media (max-width: 640px){
          .hero-control{width:36px;height:36px;border-radius:36px}
          .hero-dot{width:6px;height:6px;border-radius:6px}
          .hero-dot.active{width:18px}
        }
      `}</style>

      {/* ================= HERO SECTION (modern slider) ================= */}
      <section style={{ position: "relative", height: "70vh", minHeight: 520, overflow: "hidden" }}>
        {/* Background slides */}
        {heroImages.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: i === heroIndex ? 1 : 0, scale: i === heroIndex ? 1 : 1.03 }}
            transition={{ duration: 1.2 }}
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              zIndex: 0
            }}
          />
        ))}

        {/* Dark overlay + gradient */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,10,10,0.65), rgba(10,10,10,0.35))", zIndex: 1 }} />

        {/* Hero content */}
        <div style={{ position: "relative", zIndex: 2, display: "flex", height: "100%", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 1.5rem" }}>
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9 }}>
            <h1 style={{
              fontSize: "clamp(1.8rem, 6vw, 3.6rem)",
              margin: 0,
              fontWeight: 900,
              lineHeight: 1.02,
              background: "linear-gradient(90deg,#ff8800,#9c27b0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-1px"
            }}>Fitzo Fitness</h1>
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "clamp(0.95rem,3.5vw,1.15rem)", marginTop: "1rem", maxWidth: 860 }}>
              Transforming lives through expert coaching and community — join the journey to a stronger, healthier you.
            </p>

            <div style={{ marginTop: 24, display: "flex", gap: 12, justifyContent: "center" }}>
              <motion.a href="/register" whileHover={{ scale: 1.03 }} style={{ padding: "0.9rem 2rem", borderRadius: 999, background: "#ff8800", color: "#fff", fontWeight: 700, textDecoration: "none" }}>Get Started</motion.a>
              <motion.a href="#story" whileHover={{ scale: 1.03 }} style={{ padding: "0.9rem 2rem", borderRadius: 999, background: "rgba(255,255,255,0.08)", color: "#fff", fontWeight: 700, textDecoration: "none" }}>Our Story</motion.a>
            </div>
          </motion.div>
        </div>

        {/* Controls */}
        <div style={{ position: "absolute", left: 20, top: "50%", transform: "translateY(-50%)", zIndex: 3 }}>
          <button className="hero-control" onClick={() => setHeroIndex((h) => (h - 1 + heroImages.length) % heroImages.length)}>‹</button>
        </div>
        <div style={{ position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)", zIndex: 3 }}>
          <button className="hero-control" onClick={() => setHeroIndex((h) => (h + 1) % heroImages.length)}>›</button>
        </div>

        {/* Dots */}
        <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 3, display: "flex", gap: 8 }}>
          {heroImages.map((_, i) => (
            <button key={i} onClick={() => setHeroIndex(i)} className={"hero-dot" + (heroIndex === i ? " active" : "")} />
          ))}
        </div>
      </section>

{/* ================= STORY / MISSION ================= */}
<section id="story" style={{ padding: "8rem 2rem", maxWidth: "1400px", margin: "0 auto", position: "relative", overflow: "hidden" }}>
  {/* Animated Background Effects */}
  <motion.div
    animate={{ 
      y: [0, -100, 0],
      opacity: [0.03, 0.08, 0.03]
    }}
    transition={{ duration: 15, repeat: Infinity }}
    style={{
      position: "absolute",
      width: "800px",
      height: "800px",
      background: "radial-gradient(circle, rgba(156,39,176,0.1) 0%, transparent 70%)",
      borderRadius: "50%",
      top: "-300px",
      right: "-200px",
      filter: "blur(40px)",
      pointerEvents: "none",
      zIndex: 0
    }}
  />
  
  <motion.div
    animate={{ 
      x: [0, 100, 0],
      opacity: [0.02, 0.06, 0.02]
    }}
    transition={{ duration: 12, repeat: Infinity }}
    style={{
      position: "absolute",
      width: "600px",
      height: "600px",
      background: "radial-gradient(circle, rgba(255,136,0,0.08) 0%, transparent 70%)",
      borderRadius: "50%",
      bottom: "-200px",
      left: "-100px",
      filter: "blur(30px)",
      pointerEvents: "none",
      zIndex: 0
    }}
  />
  
  {/* Smoke Effect Particles */}
  {[...Array(15)].map((_, i) => (
    <motion.div
      key={i}
      animate={{
        x: [Math.random() * 100, Math.random() * 100 + 50],
        y: [Math.random() * 100, Math.random() * 100 + 50],
        opacity: [0, 0.1, 0],
        scale: [0, 1, 0]
      }}
      transition={{
        duration: Math.random() * 10 + 10,
        repeat: Infinity,
        delay: Math.random() * 5
      }}
      style={{
        position: "absolute",
        width: `${Math.random() * 300 + 100}px`,
        height: `${Math.random() * 300 + 100}px`,
        background: `radial-gradient(circle, rgba(${Math.random() > 0.5 ? '255,136,0' : '156,39,176'},${Math.random() * 0.1 + 0.05}) 0%, transparent 70%)`,
        borderRadius: "50%",
        filter: "blur(20px)",
        pointerEvents: "none",
        zIndex: 0,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`
      }}
    />
  ))}
  
  {/* Main Content Container */}
  <div style={{ position: "relative", zIndex: 2 }}>
    
    {/* HEADER SECTION */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      style={{ textAlign: "center", marginBottom: "5rem" }}
    >
      {/* Mirror Break Effect Container */}
      <div style={{ 
        position: "relative", 
        display: "inline-block",
        marginBottom: "2.5rem"
      }}>
        <motion.h2
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: "spring" }}
          viewport={{ once: true }}
          style={{ 
            fontSize: "4rem",
            fontWeight: "900",
            margin: 0,
            background: "linear-gradient(135deg, #ff8800 0%, #ff5500 25%, #9c27b0 50%, #673ab7 75%, #ff8800 100%)",
            backgroundSize: "300% 300%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "gradientShift 8s ease infinite",
            position: "relative",
            zIndex: 1
          }}
        >
          Our Story
        </motion.h2>
        
        {/* Mirror Break Lines */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: 0,
              scaleX: 0,
              x: i % 2 === 0 ? -20 : 20,
              y: i * 15 - 30
            }}
            whileInView={{ 
              opacity: 0.7,
              scaleX: 1,
              x: 0
            }}
            transition={{ 
              duration: 0.6,
              delay: 0.3 + i * 0.1,
              type: "spring",
              stiffness: 200
            }}
            viewport={{ once: true }}
            style={{
              position: "absolute",
              height: "1px",
              width: "120%",
              background: `linear-gradient(90deg, transparent, ${
                i % 2 === 0 ? '#ff8800' : '#9c27b0'
              }, transparent)`,
              left: "-10%",
              top: "50%",
              transform: `rotate(${i % 2 === 0 ? 5 : -5}deg)`,
              filter: "blur(1px)",
              zIndex: 0
            }}
          />
        ))}
        
        {/* Shattered Glass Effect */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          viewport={{ once: true }}
          style={{
            position: "absolute",
            inset: "-10px",
            background: "linear-gradient(45deg, transparent 45%, rgba(255,136,0,0.1) 50%, transparent 55%)",
            filter: "blur(5px)",
            zIndex: 0
          }}
        />
      </div>
      
      {/* Subtitle with Animated Line */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        viewport={{ once: true }}
        style={{
          maxWidth: "600px",
          margin: "0 auto"
        }}
      >
        <p style={{
          color: "rgba(255,255,255,0.9)",
          fontSize: "1.2rem",
          lineHeight: 1.6,
          marginBottom: "2rem"
        }}>
          From vision to reality – a journey of transformation, innovation, and community
        </p>
        
        {/* Animated Divider */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "150px" }}
          transition={{ duration: 1, delay: 0.7 }}
          viewport={{ once: true }}
          style={{
            height: "2px",
            background: "linear-gradient(90deg, transparent, #ff8800, #9c27b0, transparent)",
            margin: "0 auto",
            borderRadius: "2px"
          }}
        />
      </motion.div>
    </motion.div>
    
    {/* STORY CONTENT GRID */}
    <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "4rem",
      alignItems: "center",
      position: "relative"
    }}>
      
      {/* Left Column: Text Content */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{ position: "relative" }}
      >
        {/* Floating Card Effect */}
        <motion.div
          whileHover={{ y: -10, rotateX: 5 }}
          transition={{ duration: 0.3 }}
          style={{
            background: "linear-gradient(135deg, rgba(10,10,10,0.9), rgba(20,20,20,0.9))",
            padding: "3rem",
            borderRadius: "30px",
            border: "1px solid rgba(255,136,0,0.2)",
            backdropFilter: "blur(20px)",
            boxShadow: `
              0 25px 50px -12px rgba(0,0,0,0.5),
              inset 0 1px 0 0 rgba(255,255,255,0.1)
            `,
            position: "relative",
            overflow: "hidden"
          }}
        >
          {/* Animated Border Glow */}
          <motion.div
            animate={{
              background: [
                "linear-gradient(45deg, rgba(255,136,0,0.2), rgba(156,39,176,0.2))",
                "linear-gradient(45deg, rgba(156,39,176,0.2), rgba(255,136,0,0.2))"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            style={{
              position: "absolute",
              inset: "-1px",
              borderRadius: "30px",
              padding: "2px",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              pointerEvents: "none"
            }}
          />
          
          {/* Content */}
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            style={{
              fontSize: "2rem",
              color: "#ffae00",
              marginBottom: "1.5rem",
              fontWeight: "700"
            }}
          >
            Our Beginning
          </motion.h3>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            style={{
              color: "rgba(255,255,255,0.9)",
              lineHeight: 1.8,
              fontSize: "1.1rem",
              marginBottom: "2rem"
            }}
          >
            In 2010, two fitness enthusiasts with a dream transformed a small garage into what would become Fitzo Fitness. 
            We started with a simple belief: fitness should be accessible, empowering, and transformative for everyone.
          </motion.p>
          
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            style={{
              fontSize: "2rem",
              color: "#ffae00",
              marginBottom: "1.5rem",
              fontWeight: "700"
            }}
          >
            Our Mission
          </motion.h3>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            style={{
              color: "rgba(255,255,255,0.9)",
              lineHeight: 1.8,
              fontSize: "1.1rem"
            }}
          >
            To revolutionize fitness by combining cutting-edge science with personalized coaching, 
            creating a community where every member feels supported, motivated, and empowered to achieve their best self.
          </motion.p>
          
          {/* Animated Dots */}
          <div style={{ display: "flex", gap: "0.5rem", marginTop: "2rem" }}>
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity,
                  delay: i * 0.2 
                }}
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: i === 0 ? "#ff8800" : i === 1 ? "#9c27b0" : "#ffae00"
                }}
              />
            ))}
          </div>
        </motion.div>
        
        {/* Floating Stats */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1.5rem",
          marginTop: "2rem"
        }}>
          {[
            { value: "15+", label: "Years Excellence", color: "#ff8800" },
            { value: "5000+", label: "Members", color: "#9c27b0" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.05 }}
              style={{
                background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}10)`,
                padding: "1.5rem",
                borderRadius: "20px",
                border: `1px solid ${stat.color}30`,
                textAlign: "center",
                backdropFilter: "blur(10px)"
              }}
            >
              <div style={{ 
                fontSize: "2.5rem", 
                fontWeight: "800", 
                color: stat.color,
                lineHeight: 1 
              }}>
                {stat.value}
              </div>
              <div style={{ 
                color: "rgba(255,255,255,0.8)", 
                fontSize: "0.9rem",
                marginTop: "0.5rem"
              }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      {/* Right Column: Visual Showcase */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{ position: "relative" }}
      >
        {/* Image Gallery with 3D Effect */}
        <div style={{
          position: "relative",
          height: "500px"
        }}>
          {/* Main Image */}
          <motion.div
            initial={{ rotateY: 90 }}
            whileInView={{ rotateY: 0 }}
            transition={{ duration: 1, type: "spring" }}
            viewport={{ once: true }}
            whileHover={{ rotateY: 5, rotateX: 5 }}
            style={{
              position: "absolute",
              width: "70%",
              height: "70%",
              left: "15%",
              top: "15%",
              backgroundImage: "url(https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGV4ZXJjaXNlfGVufDB8fDB8fHww)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "25px",
              transformStyle: "preserve-3d",
              transform: "perspective(1000px)",
              boxShadow: "0 30px 60px rgba(255,136,0,0.2)",
              border: "2px solid rgba(255,136,0,0.3)"
            }}
          />
          
          {/* Secondary Image - Left */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ x: -10, y: -10 }}
            style={{
              position: "absolute",
              width: "40%",
              height: "40%",
              left: "0",
              top: "60%",
              backgroundImage: "url(https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "15px",
              transform: "rotate(-5deg)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
              border: "1px solid rgba(156,39,176,0.3)"
            }}
          />
          
          {/* Secondary Image - Right */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ x: 10, y: -10 }}
            style={{
              position: "absolute",
              width: "35%",
              height: "35%",
              right: "0",
              top: "10%",
              backgroundImage: "url(https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w-600&q=80)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "15px",
              transform: "rotate(5deg)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
              border: "1px solid rgba(255,136,0,0.3)"
            }}
          />
          
          {/* Floating Elements */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                position: "absolute",
                width: "30px",
                height: "30px",
                background: i === 0 ? "#ff8800" : i === 1 ? "#9c27b0" : "#ffae00",
                borderRadius: "50%",
                filter: "blur(5px)",
                opacity: 0.3,
                left: `${20 + i * 20}%`,
                top: `${20 + i * 15}%`
              }}
            />
          ))}
        </div>
        
        {/* Floating Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          style={{
            position: "absolute",
            bottom: "-40px",
            right: "0",
            background: "linear-gradient(135deg, rgba(255,136,0,0.15), rgba(156,39,176,0.15))",
            padding: "1.5rem",
            borderRadius: "20px",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,136,0,0.2)",
            maxWidth: "300px",
            transform: "rotate(2deg)"
          }}
        >
          <motion.div
            animate={{ rotate: [0, 5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              fontSize: "2rem",
              marginBottom: "0.5rem"
            }}
          >
            ✨
          </motion.div>
          <p style={{
            color: "rgba(255,255,255,0.9)",
            fontStyle: "italic",
            margin: 0,
            fontSize: "0.95rem"
          }}>
            "Fitness isn't about being better than someone else. It's about being better than you used to be."
          </p>
        </motion.div>
      </motion.div>
    </div>
    
    {/* TIMELINE SECTION */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      viewport={{ once: true }}
      style={{ marginTop: "6rem" }}
    >
      <h3 style={{
        textAlign: "center",
        fontSize: "2rem",
        color: "#ffae00",
        marginBottom: "3rem",
        fontWeight: "700"
      }}>
        Our Journey Timeline
      </h3>
      
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        position: "relative",
        margin: "0 2rem"
      }}>
        {/* Timeline Line */}
        <div style={{
          position: "absolute",
          left: "0",
          right: "0",
          top: "50%",
          height: "2px",
          background: "linear-gradient(90deg, #ff8800, #9c27b0)",
          zIndex: 1
        }} />
        
        {/* Timeline Points */}
        {[
          { year: "2010", event: "Founded", color: "#ff8800" },
          { year: "2014", event: "First Expansion", color: "#ffae00" },
          { year: "2018", event: "Digital Platform", color: "#9c27b0" },
          { year: "2023", event: "Global Reach", color: "#673ab7" }
        ].map((point, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.2 }}
            style={{
              position: "relative",
              zIndex: 2,
              textAlign: "center"
            }}
          >
            <div style={{
              width: "20px",
              height: "20px",
              background: point.color,
              borderRadius: "50%",
              margin: "0 auto 1rem",
              boxShadow: `0 0 20px ${point.color}`,
              position: "relative"
            }}>
              {/* Pulse Animation */}
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  position: "absolute",
                  inset: "-10px",
                  background: point.color,
                  borderRadius: "50%",
                  opacity: 0.3
                }}
              />
            </div>
            <div style={{
              color: "white",
              fontWeight: "700",
              fontSize: "1.2rem"
            }}>
              {point.year}
            </div>
            <div style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "0.9rem",
              marginTop: "0.25rem"
            }}>
              {point.event}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </div>
  
  {/* Add CSS Animation for Gradient */}
  <style>{`
    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
  `}</style>
</section>


      {/* ================= SERVICES ================= */}
      <section style={{ padding: "6rem 2rem", background: "linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
              {/* ================= TRAINERS ================= */}
              <section style={{ padding: "6rem 2rem", background: "linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)" }}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true, margin: "-100px" }}
                  style={{ textAlign: "center", marginBottom: "4rem" }}
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: "700",
                      color: "#ff8800",
                      letterSpacing: "2px",
                      textTransform: "uppercase"
                    }}
                  >
                    Expert Team
                  </motion.span>
                  <h2 style={{ 
                    textAlign: "center", 
                    fontSize: "3rem", 
                    marginTop: "1rem",
                    background: "linear-gradient(135deg, #ffae00, #ff8800)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    fontWeight: "900"
                  }}>
                    Meet Our Trainers
                  </h2>
                </motion.div>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "2.5rem"
                  }}
                >
                  {[
                    { name: "Sarah Khan", role: "Certified Personal Trainer", img: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHRyYWluZXJ8ZW58MHx8MHx8fDA%3D", specialty: "Strength Training" },
                    { name: "Ali Ahmed", role: "Strength & Conditioning Coach", img: "https://images.unsplash.com/photo-1704223523169-52feeed90365?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBlcnNvbmFsJTIwdHJhaW5lcnxlbnwwfHwwfHx8MA%3D%3D", specialty: "Cardio & Conditioning" },
                    { name: "Ayesha Noor", role: "Yoga & Wellness Coach", img: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3", specialty: "Flexibility & Recovery" }
                  ].map((trainer, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ y: -15, scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        background: "linear-gradient(135deg, rgba(255, 136, 0, 0.1), rgba(156, 39, 176, 0.1))",
                        borderRadius: "24px",
                        overflow: "hidden",
                        boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
                        border: "1px solid rgba(255, 136, 0, 0.15)"
                      }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                        style={{
                          overflow: "hidden",
                          height: "300px"
                        }}
                      >
                        <img 
                          src={trainer.img} 
                          alt={trainer.name} 
                          style={{ 
                            width: "100%", 
                            height: "100%", 
                            objectFit: "cover"
                          }} 
                        />
                      </motion.div>
                      <div style={{ padding: "2rem" }}>
                        <h3 style={{ margin: 0, color: "#ffae00", fontSize: "1.3rem", fontWeight: "700" }}>
                          {trainer.name}
                        </h3>
                        <p style={{ marginTop: "0.5rem", color: "#ff8800", fontWeight: "600", fontSize: "0.95rem" }}>
                          {trainer.role}
                        </p>
                        <p style={{ marginTop: "0.8rem", color: "rgba(255,255,255,0.75)", lineHeight: "1.6" }}>
                          Specializes in {trainer.specialty}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </section>

              {/* ================= GALLERY ================= */}
              <section style={{ padding: "6rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true, margin: "-100px" }}
                  style={{ textAlign: "center", marginBottom: "4rem" }}
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: "700",
                      color: "#ff8800",
                      letterSpacing: "2px",
                      textTransform: "uppercase"
                    }}
                  >
                    Our Facilities
                  </motion.span>
                  <h2 style={{ 
                    textAlign: "center", 
                    fontSize: "3rem", 
                    marginTop: "1rem",
                    background: "linear-gradient(135deg, #ffae00, #ff8800)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    fontWeight: "900"
                  }}>
                    Gym Gallery
                  </h2>
                </motion.div>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "2rem"
                  }}
                >
                  {[
                    "https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
                    "https://images.unsplash.com/photo-1576678927484-cc907957088c",
                    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
                    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77",
                    "https://plus.unsplash.com/premium_photo-1663050901483-ee8703cc8372?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dHJhaW5lcnxlbnwwfHwwfHx8MA%3D%3D",
                    "https://images.unsplash.com/photo-1549576490-b0b4831ef60a",
                    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHJhaW5lcnxlbnwwfHwwfHx8MA%3D%3D",
                    "https://media.istockphoto.com/id/1349918931/photo/group-of-athletes-exercising-on-treadmills-in-a-gym.jpg?s=612x612&w=0&k=20&c=VbL16dbj2-cyVW5S_ofC7lFGCM3fao8bhJeqJF58wFE="
                  ].map((img, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ scale: 1.08, y: -10 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        borderRadius: "18px",
                        overflow: "hidden",
                        boxShadow: "0 20px 45px rgba(0,0,0,0.5)",
                        border: "1px solid rgba(255, 136, 0, 0.15)",
                        height: "250px",
                        cursor: "pointer"
                      }}
                    >
                      <motion.img
                        src={img}
                        alt="Gym"
                        whileHover={{ scale: 1.15 }}
                        transition={{ duration: 0.3 }}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block"
                        }}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </section>

              {/* ================= ACHIEVEMENTS ================= */}
              <section style={{ padding: "6rem 2rem", background: "linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)" }}>
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "2.5rem",
                    textAlign: "center"
                  }}
                >
                  {[
                    { number: "10+", label: "Years Experience", icon: "🏆" },
                    { number: "5,000+", label: "Happy Clients", icon: "😊" },
                    { number: "50+", label: "Certified Trainers", icon: "👨‍🏫" },
                    { number: "100+", label: "Programs", icon: "📚" }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ y: -10, scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        background: "linear-gradient(135deg, rgba(255, 136, 0, 0.15), rgba(156, 39, 176, 0.15))",
                        padding: "2.5rem 1.5rem",
                        borderRadius: "20px",
                        boxShadow: "0 20px 45px rgba(0,0,0,0.4)",
                        border: "1px solid rgba(255, 136, 0, 0.15)",
                        position: "relative",
                        overflow: "hidden"
                      }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        style={{ fontSize: "2.5rem", marginBottom: "1rem" }}
                      >
                        {item.icon}
                      </motion.div>
                      <h3 style={{ 
                        fontSize: "2.5rem", 
                        margin: 0, 
                        color: "#ffae00",
                        fontWeight: "900"
                      }}>
                        {item.number}
                      </h3>
                      <p style={{ marginTop: "0.5rem", color: "rgba(255,255,255,0.75)", fontSize: "1rem" }}>
                        {item.label}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </section>

              {/* ================= TESTIMONIALS ================= */}
              <section style={{ padding: "6rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true, margin: "-100px" }}
                  style={{ textAlign: "center", marginBottom: "4rem" }}
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: "700",
                      color: "#ff8800",
                      letterSpacing: "2px",
                      textTransform: "uppercase"
                    }}
                  >
                    Success Stories
                  </motion.span>
                  <h2 style={{ 
                    textAlign: "center", 
                    fontSize: "3rem", 
                    marginTop: "1rem",
                    background: "linear-gradient(135deg, #ffae00, #ff8800)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    fontWeight: "900"
                  }}>
                    What Our Clients Say
                  </h2>
                </motion.div>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "2.5rem"
                  }}
                >
                  {[
                    { name: "Ahmed Raza", review: "Fitzo Fitness changed my life! I lost 12kg and gained confidence. The trainers are supportive and the results speak for themselves.", rating: 5 },
                    { name: "Sara Malik", review: "The trainers are amazing and the workouts are fun and effective. I never thought fitness could be this enjoyable and sustainable.", rating: 5 },
                    { name: "Usman Ali", review: "Best fitness platform I've ever used. Highly recommended! The personalized approach really makes the difference in achieving goals.", rating: 5 }
                  ].map((testi, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ y: -10, scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        background: "linear-gradient(135deg, rgba(255, 136, 0, 0.1), rgba(156, 39, 176, 0.1))",
                        padding: "2.5rem",
                        borderRadius: "20px",
                        boxShadow: "0 20px 45px rgba(0,0,0,0.4)",
                        border: "1px solid rgba(255, 136, 0, 0.15)"
                      }}
                    >
                      <div style={{
                        display: "flex",
                        gap: "0.3rem",
                        marginBottom: "1rem"
                      }}>
                        {[...Array(testi.rating)].map((_, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            style={{ fontSize: "1.2rem" }}
                          >
                            ⭐
                          </motion.span>
                        ))}
                      </div>
                      <p style={{ fontStyle: "italic", color: "rgba(255,255,255,0.85)", lineHeight: "1.8", marginBottom: "1.5rem" }}>
                        "{testi.review}"
                      </p>
                      <motion.h4 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        viewport={{ once: true }}
                        style={{ marginTop: "1rem", color: "#ffae00", fontWeight: "700" }}
                      >
                        — {testi.name}
                      </motion.h4>
                    </motion.div>
                  ))}
                </motion.div>
              </section>

             
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={{
              fontSize: "0.95rem",
              fontWeight: "700",
              color: "#ff8800",
              letterSpacing: "2px",
              textTransform: "uppercase"
            }}
          >
            What We Offer
          </motion.span>
          <h2 style={{ 
            textAlign: "center", 
            fontSize: "3rem", 
            marginTop: "1rem",
            background: "linear-gradient(135deg, #ffae00, #ff8800)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "900"
          }}>
            Premium Services
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2.5rem"
          }}
        >
          {[
            { title: "Personal Training", desc: "One-on-one customized fitness coaching tailored to your goals.", icon: "💪" },
            { title: "Online Coaching", desc: "Train anywhere with expert guidance and personalized plans.", icon: "🌐" },
            { title: "Nutrition Plans", desc: "Personalized diet plans crafted for optimal results.", icon: "🥗" },
            { title: "Group Classes", desc: "High-energy workouts in a motivating community environment.", icon: "👥" },
            { title: "Home Workouts", desc: "Effective exercises you can do from the comfort of your home.", icon: "🏠" },
            { title: "Recovery & Rehab", desc: "Injury prevention and recovery programs for your health.", icon: "🩺" }
          ].map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              style={{
                background: "linear-gradient(135deg, rgba(255, 136, 0, 0.1), rgba(156, 39, 176, 0.1))",
                padding: "2.5rem",
                borderRadius: "20px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                border: "1px solid rgba(255, 136, 0, 0.15)",
                position: "relative",
                overflow: "hidden"
              }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                style={{ fontSize: "2.5rem", marginBottom: "1rem" }}
              >
                {service.icon}
              </motion.div>
              <h3 style={{ color: "#ffae00", marginBottom: "0.8rem", fontSize: "1.3rem", fontWeight: "700" }}>
                {service.title}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: "1.7", fontSize: "1rem" }}>
                {service.desc}
              </p>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
                style={{
                  height: "2px",
                  background: "linear-gradient(90deg, #ff8800, #9c27b0, transparent)",
                  marginTop: "1.5rem",
                  transformOrigin: "left"
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ================= VIDEO SLIDER ================= */}
      <section style={{ padding: "6rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={{
              fontSize: "0.95rem",
              fontWeight: "700",
              color: "#ff8800",
              letterSpacing: "2px",
              textTransform: "uppercase"
            }}
          >
            Inspiration
          </motion.span>
          <h2 style={{ 
            textAlign: "center", 
            fontSize: "3rem", 
            marginTop: "1rem",
            background: "linear-gradient(135deg, #ffae00, #ff8800)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "900"
          }}>
            Workout Videos
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            position: "relative",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 30px 60px rgba(255, 136, 0, 0.2)",
            border: "1px solid rgba(255, 136, 0, 0.15)",
            aspectRatio: "16/9",
            marginBottom: "3rem",
            background: "#000"
          }}
        >
          <motion.div
            key={currentVideoIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              width: "100%",
              height: "100%"
            }}
          >
            <iframe
              width="100%"
              height="100%"
              src={videos[currentVideoIndex]}
              title="Workout Video"
              frameBorder="0"
              allowFullScreen
              style={{ display: "block" }}
            ></iframe>
          </motion.div>

          {/* Navigation Buttons */}
          <motion.button
            onClick={() => setCurrentVideoIndex((prev) => (prev - 1 + videos.length) % videos.length)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{
              position: "absolute",
              left: "1rem",
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(255, 136, 0, 0.8)",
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
              backdropFilter: "blur(10px)"
            }}
          >
            ❮
          </motion.button>

          <motion.button
            onClick={() => setCurrentVideoIndex((prev) => (prev + 1) % videos.length)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{
              position: "absolute",
              right: "1rem",
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(255, 136, 0, 0.8)",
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
              backdropFilter: "blur(10px)"
            }}
          >
            ❯
          </motion.button>

          {/* Slide Indicators */}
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
              <motion.button
                key={index}
                onClick={() => setCurrentVideoIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                style={{
                  width: currentVideoIndex === index ? "30px" : "10px",
                  height: "10px",
                  borderRadius: "5px",
                  background: currentVideoIndex === index ? "#ff8800" : "rgba(255, 255, 255, 0.5)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* More Videos Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem"
        }}>
          {videos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setCurrentVideoIndex(index)}
              whileHover={{ scale: 1.05, y: -5 }}
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 15px 40px rgba(0,0,0,0.4)",
                cursor: "pointer",
                border: currentVideoIndex === index ? "2px solid #ff8800" : "none"
              }}
            >
              <iframe
                width="100%"
                height="180"
                src={video}
                title="Workout Video"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </motion.div>
          ))}
        </div>
      </section>

       {/* ================= CTA ================= */}
              <section style={{
                padding: "7rem 2rem",
                textAlign: "center",
                background: "linear-gradient(135deg, #ff8800, #9c27b0)",
                position: "relative",
                overflow: "hidden"
              }}>
                <motion.div
                  animate={{ 
                    x: [-100, 100, -100],
                    opacity: [0.05, 0.15, 0.05]
                  }}
                  transition={{ duration: 10, repeat: Infinity }}
                  style={{
                    position: "absolute",
                    width: "500px",
                    height: "500px",
                    background: "radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)",
                    borderRadius: "50%",
                    top: "-150px",
                    left: "-150px"
                  }}
                />

                <motion.h2
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  style={{ 
                    fontSize: "3rem", 
                    marginBottom: "1.5rem", 
                    color: "white",
                    fontWeight: "900",
                    position: "relative",
                    zIndex: 2
                  }}
                >
                  Ready to Transform Your Life?
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                  style={{ 
                    maxWidth: "600px", 
                    margin: "0 auto 2.5rem", 
                    color: "rgba(255,255,255,0.95)", 
                    fontSize: "1.2rem",
                    lineHeight: "1.8",
                    position: "relative",
                    zIndex: 2
                  }}
                >
                  Join Fitzo Fitness today and start your journey toward a healthier, stronger, and happier you. Let's achieve your goals together!
                </motion.p>

                <motion.a
                  href="/register"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.08, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    display: "inline-block",
                    padding: "1rem 3rem",
                    borderRadius: "50px",
                    background: "white",
                    color: "#ff8800",
                    fontWeight: "700",
                    textDecoration: "none",
                    boxShadow: "0 15px 35px rgba(0,0,0,0.3)",
                    cursor: "pointer",
                    fontSize: "1.05rem",
                    position: "relative",
                    zIndex: 2,
                    transition: "all 0.3s ease"
                  }}
                >
                  Join Now
                </motion.a>
              </section>
      <Footer />
    </div>
  );
}
