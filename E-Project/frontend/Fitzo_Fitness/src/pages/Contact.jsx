import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import LandingNavbar from "../components/LandingNavbar";
import Footer from "../components/Footer";
import { 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope, 
  FaClock, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn,
  FaPaperPlane,
  FaUser,
  FaChevronDown,
  FaChevronUp,
  FaCommentDots,
  FaArrowRight,
  FaStar,
  FaCheckCircle,
  FaGlobeAmericas
} from "react-icons/fa";
import { IoIosSend } from "react-icons/io";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [showChat, setShowChat] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  // Image slider data
  const sliderImages = [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&auto=format&fit=crop&q=80",
    "https://plus.unsplash.com/premium_photo-1664910207555-fac63513e7ad?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29ya291dHxlbnwwfHwwfHx8MA%3D%3D",
    "https://media.istockphoto.com/id/2218555195/photo/young-woman-shadowboxes-while-holding-dumbbells.jpg?s=612x612&w=0&k=20&c=YGmi3zWpZMRMh8lozbDjV47dq9IXp0S-ZlcWybsa68o=",
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1600&auto=format&fit=crop&q=80"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [sliderImages.length]);

  useEffect(() => {
    setTimeout(() => setIsMapLoaded(true), 1500);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  const faqs = [
    {
      question: "What are your business hours?",
      answer: "We're available Monday to Friday from 6:00 AM to 11:00 PM, and weekends from 7:00 AM to 9:00 PM."
    },
    {
      question: "Do you offer virtual training sessions?",
      answer: "Yes! We offer both in-person and virtual training sessions. You can choose what works best for you."
    },
    {
      question: "How do I cancel or reschedule my membership?",
      answer: "You can manage your membership through your online account or contact our support team at least 48 hours before your scheduled session."
    },
    {
      question: "What safety measures do you have in place?",
      answer: "We follow strict safety protocols including regular equipment sanitization, social distancing measures, and health checks for all staff."
    },
    {
      question: "Do you offer nutrition counseling?",
      answer: "Yes, we have certified nutritionists who provide personalized meal plans and dietary guidance."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Fitness Enthusiast",
      content: "The trainers at Fitzo are amazing! They helped me achieve my fitness goals in just 3 months.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      name: "Michael Chen",
      role: "Professional Athlete",
      content: "Best fitness facility I've trained at. The equipment is top-notch and the staff is incredibly supportive.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      name: "Emma Rodriguez",
      role: "Yoga Instructor",
      content: "The community here is wonderful. I've made great friends and improved my fitness dramatically.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    }
  ];

  const stats = [
    { value: "24/7", label: "Support Available", icon: "🕒" },
    { value: "15min", label: "Avg Response Time", icon: "⚡" },
    { value: "98%", label: "Satisfaction Rate", icon: "😊" },
    { value: "5000+", label: "Happy Members", icon: "👥" }
  ];

  return (
    <div style={{ 
      background: "linear-gradient(135deg, #000000 0%, #000000 50%, #0a0a0a 100%)", 
      color: "white", 
      minHeight: "100vh",
      overflowX: "hidden",
      position: "relative"
    }}>
      
      {/* Animated Background Particles */}
      <div style={{
        position: "fixed",
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0
      }}>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: ["0vh", "-100vh"],
              x: [0, Math.sin(i) * 100],
              rotate: [0, 360],
              opacity: [0, 0.5, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
            style={{
              position: "absolute",
              width: "2px",
              height: "20px",
              background: `linear-gradient(to bottom, transparent, ${
                Math.random() > 0.5 ? '#ff8800' : '#9c27b0'
              }, transparent)`,
              left: `${Math.random() * 100}%`,
              filter: "blur(1px)"
            }}
          />
        ))}
      </div>
      
      {/* ================= HERO SLIDER SECTION ================= */}
      <section style={{
        position: "relative",
        height: "100vh",
        minHeight: "600px",
        overflow: "hidden"
      }}>
        {/* Slider Images */}
        <div style={{
          position: "absolute",
          width: "100%",
          height: "100%"
        }}>
          {sliderImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ 
                opacity: currentSlide === index ? 1 : 0,
                scale: currentSlide === index ? 1 : 1.1
              }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                backgroundImage: `url(${img})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "brightness(0.4)"
              }}
            />
          ))}
          
          {/* Gradient Overlay */}
          <div style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            background: "linear-gradient(to bottom, rgba(10,10,10,0.7), rgba(10,10,10,0.9))",
            mixBlendMode: "multiply"
          }} />
          
          {/* Animated Grid Pattern */}
          <div style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundImage: `
              linear-gradient(90deg, rgba(255,136,0,0.05) 1px, transparent 1px),
              linear-gradient(rgba(255,136,0,0.05) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            opacity: 0.3
          }} />
        </div>
        
        {/* Hero Content */}
        <div style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 2rem"
        }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 1, -1, 0]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{
                display: "inline-block",
                padding: "0.8rem 2rem",
                background: "linear-gradient(135deg, rgba(255,136,0,0.2), rgba(156,39,176,0.2))",
                borderRadius: "50px",
                border: "1px solid rgba(255,136,0,0.3)",
                marginBottom: "2rem",
                backdropFilter: "blur(10px)"
              }}
            >
              <span style={{
                color: "#ff8800",
                fontWeight: "700",
                fontSize: "0.9rem",
                letterSpacing: "3px",
                textTransform: "uppercase"
              }}>
                Get In Touch
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              style={{
                fontSize: "clamp(3rem, 6vw, 5rem)",
                fontWeight: "900",
                margin: "0 0 1.5rem 0",
                background: "linear-gradient(135deg, #ff8800, #ff5500, #9c27b0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                lineHeight: "1.1",
                letterSpacing: "-0.02em"
              }}
            >
              Let's Connect &<br />Transform Together
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
              style={{
                fontSize: "1.3rem",
                color: "rgba(255,255,255,0.85)",
                maxWidth: "700px",
                margin: "0 auto 3rem",
                lineHeight: "1.6"
              }}
            >
              Your journey to fitness excellence starts with a conversation. 
              Reach out to our expert team for personalized guidance.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                flexWrap: "wrap"
              }}
            >
              <motion.a
                href="#contact-form"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "1rem 2.5rem",
                  background: "linear-gradient(135deg, #ff8800, #ff5500)",
                  borderRadius: "50px",
                  color: "white",
                  textDecoration: "none",
                  fontWeight: "700",
                  fontSize: "1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  boxShadow: "0 10px 30px rgba(255,136,0,0.3)"
                }}
              >
                <FaPaperPlane /> Send Message
              </motion.a>
              
              <motion.a
                href="#map"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "1rem 2.5rem",
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "50px",
                  color: "white",
                  textDecoration: "none",
                  fontWeight: "700",
                  fontSize: "1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  backdropFilter: "blur(10px)"
                }}
              >
                <FaMapMarkerAlt /> Visit Us
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Slider Controls */}
        <div style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "1rem",
          zIndex: 3
        }}>
          {sliderImages.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentSlide(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              style={{
                width: currentSlide === index ? "40px" : "12px",
                height: "12px",
                background: currentSlide === index ? "#ff8800" : "rgba(255,255,255,0.3)",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
            />
          ))}
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: "absolute",
            bottom: "4rem",
            left: "50%",
            transform: "translateX(-50%)",
            color: "rgba(255,255,255,0.5)",
            fontSize: "0.9rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}
        >
          Scroll to explore
          <FaArrowRight />
        </motion.div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section style={{ padding: "4rem 2rem", maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2rem",
          marginBottom: "6rem"
        }}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.05 }}
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
                padding: "2rem",
                borderRadius: "20px",
                border: "1px solid rgba(255,136,0,0.1)",
                backdropFilter: "blur(20px)",
                textAlign: "center",
                position: "relative",
                overflow: "hidden"
              }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{
                  position: "absolute",
                  width: "100px",
                  height: "100px",
                  background: "radial-gradient(circle, rgba(255,136,0,0.1) 0%, transparent 70%)",
                  borderRadius: "50%",
                  top: "-30px",
                  right: "-30px"
                }}
              />
              
              <div style={{
                fontSize: "2.5rem",
                marginBottom: "0.5rem",
                opacity: 0.8
              }}>
                {stat.icon}
              </div>
              
              <div style={{
                fontSize: "2.2rem",
                fontWeight: "800",
                color: "#ff8800",
                marginBottom: "0.5rem"
              }}>
                {stat.value}
              </div>
              
              <div style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "0.95rem",
                fontWeight: "600"
              }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT INFO CARDS ================= */}
      <section style={{ padding: "4rem 2rem", maxWidth: "1400px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <h2 style={{
            fontSize: "3rem",
            fontWeight: "800",
            background: "linear-gradient(135deg, #e72c74, #ff8800)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "1rem"
          }}>
            Multiple Ways to Connect
          </h2>
          <p style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: "1.1rem",
            maxWidth: "600px",
            margin: "0 auto"
          }}>
            Choose your preferred method to get in touch with our expert team
          </p>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
          marginBottom: "6rem"
        }}>
          {[
            {
              icon: <FaMapMarkerAlt />,
              title: "Visit Our Studio",
              content: "123 Fitness Street, Health District",
              subtext: "Parking available on premises",
              color: "#ff8800",
              gradient: "linear-gradient(135deg, rgba(255,136,0,0.15), rgba(255,136,0,0.05))"
            },
            {
              icon: <FaPhone />,
              title: "Call Us Directly",
              content: "+1 (555) 123-4567",
              subtext: "Mon-Fri: 6AM-11PM | Sat-Sun: 7AM-9PM",
              color: "#9c27b0",
              gradient: "linear-gradient(135deg, rgba(156,39,176,0.15), rgba(156,39,176,0.05))"
            },
            {
              icon: <FaEnvelope />,
              title: "Email Support",
              content: "support@fitzofitness.com",
              subtext: "Typically responds within 2 hours",
              color: "#00bcd4",
              gradient: "linear-gradient(135deg, rgba(0,188,212,0.15), rgba(0,188,212,0.05))"
            },
            {
              icon: <FaGlobeAmericas />,
              title: "Virtual Consultation",
              content: "Book Online Session",
              subtext: "Available worldwide via Zoom",
              color: "#4caf50",
              gradient: "linear-gradient(135deg, rgba(76,175,80,0.15), rgba(76,175,80,0.05))"
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -15, scale: 1.02 }}
              style={{
                background: item.gradient,
                padding: "2.5rem",
                borderRadius: "24px",
                border: `1px solid ${item.color}30`,
                backdropFilter: "blur(20px)",
                position: "relative",
                overflow: "hidden",
                cursor: "pointer"
              }}
            >
              {/* Animated Border */}
              <motion.div
                animate={{ 
                  background: [
                    `linear-gradient(135deg, ${item.color}20, transparent)`,
                    `linear-gradient(135deg, transparent, ${item.color}20)`,
                    `linear-gradient(135deg, ${item.color}20, transparent)`
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{
                  position: "absolute",
                  inset: "-1px",
                  borderRadius: "24px",
                  padding: "2px",
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                  pointerEvents: "none"
                }}
              />
              
              <div style={{
                fontSize: "2.8rem",
                color: item.color,
                marginBottom: "1.5rem",
                filter: "drop-shadow(0 0 20px rgba(255,255,255,0.1))"
              }}>
                {item.icon}
              </div>
              
              <h3 style={{
                fontSize: "1.5rem",
                color: "white",
                marginBottom: "1rem",
                fontWeight: "700"
              }}>
                {item.title}
              </h3>
              
              <p style={{
                color: item.color,
                fontSize: "1.2rem",
                fontWeight: "600",
                marginBottom: "0.5rem"
              }}>
                {item.content}
              </p>
              
              <p style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "0.9rem",
                lineHeight: "1.4"
              }}>
                {item.subtext}
              </p>
              
              <motion.div
                whileHover={{ x: 5 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginTop: "1.5rem",
                  color: item.color,
                  fontWeight: "600",
                  fontSize: "0.9rem"
                }}
              >
                Learn More <FaArrowRight />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

{/* ================= MAP & FORM SECTION ================= */}
<section style={{ padding: "6rem 2rem", maxWidth: "1400px", margin: "0 auto" }}>
  <div style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "4rem",
    alignItems: "start"
  }}>
    
    {/* Left Column: Interactive Map */}
    <motion.div
      id="map"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 style={{
        fontSize: "2.8rem",
        color: "#ff00bf",
        background: "linear-gradient(135deg, #e72c74, #ff8800)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        marginBottom: "2rem",
        fontWeight: "800",
        display: "flex",
        alignItems: "center",
        gap: "1rem"
      }}>
        <FaMapMarkerAlt /> Find Our Location
      </h2>
      
      {/* Enhanced Interactive Map Container */}
      <div style={{
        position: "relative",
        borderRadius: "30px",
        overflow: "hidden",
        boxShadow: "0 40px 80px rgba(0,0,0,0.4)",
        border: "1px solid rgba(255, 136, 0, 0.2)",
        height: "550px",
        background: "linear-gradient(135deg, #1a1a1a, #121212)"
      }}>
        
        {/* Map Loading Animation */}
        {!isMapLoaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, #1a1a1a, #121212)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              zIndex: 2
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              style={{
                width: "60px",
                height: "60px",
                border: "3px solid rgba(255,136,0,0.2)",
                borderTopColor: "#ff8800",
                borderRadius: "50%",
                marginBottom: "1.5rem"
              }}
            />
            <p style={{ color: "rgba(255,255,255,0.7)" }}>Loading interactive map...</p>
          </motion.div>
        )}
        
        {/* Animated Map Elements */}
        <div style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden"
        }}>
          {/* Background Pattern */}
          <div style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              radial-gradient(circle at 20% 80%, rgba(255,136,0,0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(156,39,176,0.1) 0%, transparent 50%),
              linear-gradient(45deg, transparent 48%, rgba(255,136,0,0.05) 50%, transparent 52%),
              linear-gradient(-45deg, transparent 48%, rgba(255,136,0,0.05) 50%, transparent 52%)
            `,
            backgroundSize: "100px 100px"
          }} />
          
          {/* Interactive Pins */}
          {[
            { x: "30%", y: "40%", label: "Main Entrance", color: "#ff8800" },
            { x: "60%", y: "60%", label: "Parking", color: "#9c27b0" },
            { x: "40%", y: "70%", label: "Training Area", color: "#00bcd4" },
            { x: "70%", y: "30%", label: "Reception", color: "#4caf50" }
          ].map((pin, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.2 }}
              style={{
                position: "absolute",
                left: pin.x,
                top: pin.y,
                cursor: "pointer",
                zIndex: 2
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                style={{
                  width: "20px",
                  height: "20px",
                  background: pin.color,
                  borderRadius: "50%",
                  position: "relative",
                  filter: "drop-shadow(0 0 10px rgba(255,255,255,0.3))"
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{
                    position: "absolute",
                    inset: "-10px",
                    background: pin.color,
                    borderRadius: "50%",
                    opacity: 0.3
                  }}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileHover={{ opacity: 1, y: 0 }}
                style={{
                  position: "absolute",
                  top: "30px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "rgba(0,0,0,0.8)",
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                  whiteSpace: "nowrap",
                  fontSize: "0.8rem",
                  border: `1px solid ${pin.color}`,
                  backdropFilter: "blur(10px)"
                }}
              >
                {pin.label}
              </motion.div>
            </motion.div>
          ))}
          
          {/* Location Info Overlay */}
          <div style={{
            position: "absolute",
            bottom: "2rem",
            left: "2rem",
            right: "2rem",
            background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
            backdropFilter: "blur(20px)",
            padding: "1.5rem",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.1)"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
              <div style={{
                width: "50px",
                height: "50px",
                background: "linear-gradient(135deg, #ff8800, #ff5500)",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.5rem"
              }}>
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 style={{ margin: "0 0 0.25rem 0", color: "white" }}>Fitzo Fitness HQ</h4>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.7)", fontSize: "0.9rem" }}>
                  123 Fitness Street, Health District
                </p>
              </div>
            </div>
            
            <div style={{ display: "flex", gap: "1.5rem" }}>
              <motion.a
                href="https://maps.google.com"
                whileHover={{ scale: 1.05 }}
                style={{
                  padding: "0.8rem 1.5rem",
                  background: "rgba(255, 136, 0, 0.2)",
                  border: "1px solid #ff8800",
                  borderRadius: "12px",
                  color: "#ff8800",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "0.9rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem"
                }}
              >
                <FaGlobeAmericas /> Open in Maps
              </motion.a>
              
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                style={{
                  padding: "0.8rem 1.5rem",
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "12px",
                  color: "white",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "0.9rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem"
                }}
              >
                <FaArrowRight /> Get Directions
              </motion.a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Nearby Facilities */}
      <div style={{
        marginTop: "2rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: "1rem"
      }}>
        {[
          { label: "Free Parking", icon: "🅿️" },
          { label: "Public Transport", icon: "🚌" },
          { label: "24/7 Access", icon: "🔑" },
          { label: "WiFi", icon: "📶" }
        ].map((facility, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            style={{
              background: "rgba(255,255,255,0.05)",
              padding: "1rem",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              border: "1px solid rgba(255,255,255,0.1)"
            }}
          >
            <span style={{ fontSize: "1.2rem" }}>{facility.icon}</span>
            <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.8)" }}>
              {facility.label}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
    
    {/* Right Column: Contact Form - COMPLETELY REVISED LAYOUT */}
    <motion.div
      id="contact-form"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      style={{ width: "80%" }}
    >
      <h2 style={{
        fontSize: "2.8rem",
        color: "#ffae00",
        background: "linear-gradient(135deg, #e72c74, #ff8800)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        marginBottom: "0.5rem",
        fontWeight: "800"
      }}>
        Send a Message
      </h2>
      
      <p style={{
        color: "rgba(255,255,255,0.7)",
        marginBottom: "2.5rem",
        fontSize: "1.1rem"
      }}>
        Fill out the form below and our team will get back to you within 24 hours
      </p>
      
      <motion.form
        onSubmit={handleSubmit}
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
          padding: "3rem",
          borderRadius: "30px",
          border: "1px solid rgba(255, 136, 0, 0.2)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 30px 60px rgba(0,0,0,0.2)",
          width: "100%"
        }}
      >
        {/* Form Header */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "2.5rem",
          paddingBottom: "1.5rem",
          borderBottom: "1px solid rgba(255,255,255,0.1)"
        }}>
          <div style={{
            width: "50px",
            height: "50px",
            background: "linear-gradient(135deg, #ff8800, #ff5500)",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.5rem"
          }}>
            <IoIosSend />
          </div>
          <div>
            <h3 style={{ margin: "0 0 0.25rem 0", color: "white" }}>Quick Response</h3>
            <p style={{ margin: 0, color: "rgba(255,255,255,0.6)", fontSize: "0.9rem" }}>
              We typically respond within 2 hours during business hours
            </p>
          </div>
        </div>
        
        {/* Form Fields Grid - FIXED LAYOUT */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "1fr 1fr", 
          gap: "1.5rem",
          marginBottom: "1.5rem"
        }}>
          
          {/* Name Field */}
          <div style={{ width: "100%" }}>
            <label style={{
              display: "block",
              marginBottom: "0.8rem",
              color: "rgba(255,255,255,0.9)",
              fontWeight: "600",
              fontSize: "0.95rem"
            }}>
              Your Name *
            </label>
            <div style={{ position: "relative", width: "100%" }}>
              <FaUser style={{
                position: "absolute",
                left: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#ff8800",
                fontSize: "1.1rem",
                zIndex: 1
              }} />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="John Doe"
                style={{
                  width: "100%",
                  padding: "1rem 1rem 1rem 3rem",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "12px",
                  color: "white",
                  fontSize: "1rem",
                  transition: "all 0.3s ease",
                  boxSizing: "border-box",
                  display: "block"
                }}
              />
            </div>
          </div>
          
          {/* Email Field */}
          <div style={{ width: "100%" }}>
            <label style={{
              display: "block",
              marginBottom: "0.8rem",
              color: "rgba(255,255,255,0.9)",
              fontWeight: "600",
              fontSize: "0.95rem"
            }}>
              Email Address *
            </label>
            <div style={{ position: "relative", width: "100%" }}>
              <FaEnvelope style={{
                position: "absolute",
                left: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#ff8800",
                fontSize: "1.1rem",
                zIndex: 1
              }} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="john@example.com"
                style={{
                  width: "100%",
                  padding: "1rem 1rem 1rem 3rem",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "12px",
                  color: "white",
                  fontSize: "1rem",
                  transition: "all 0.3s ease",
                  boxSizing: "border-box",
                  display: "block"
                }}
              />
            </div>
          </div>
        </div>
        
        {/* Second Row - Phone and Subject */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "1fr 1fr", 
          gap: "1.5rem",
          marginBottom: "1.5rem"
        }}>
          
          {/* Phone Field */}
          <div style={{ width: "100%" }}>
            <label style={{
              display: "block",
              marginBottom: "0.8rem",
              color: "rgba(255,255,255,0.9)",
              fontWeight: "600",
              fontSize: "0.95rem"
            }}>
              Phone Number
            </label>
            <div style={{ position: "relative", width: "100%" }}>
              <FaPhone style={{
                position: "absolute",
                left: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#ff8800",
                fontSize: "1.1rem",
                zIndex: 1
              }} />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+1 (555) 000-0000"
                style={{
                  width: "100%",
                  padding: "1rem 1rem 1rem 3rem",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "12px",
                  color: "white",
                  fontSize: "1rem",
                  transition: "all 0.3s ease",
                  boxSizing: "border-box",
                  display: "block"
                }}
              />
            </div>
          </div>
          
          {/* Subject Field */}
          <div style={{ width: "100%" }}>
            <label style={{
              display: "block",
              marginBottom: "0.8rem",
              color: "rgba(255,255,255,0.9)",
              fontWeight: "600",
              fontSize: "0.95rem"
            }}>
              Subject *
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              required
              placeholder="How can we help you?"
              style={{
                width: "100%",
                padding: "1rem",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "12px",
                color: "white",
                fontSize: "1rem",
                transition: "all 0.3s ease",
                boxSizing: "border-box",
                display: "block"
              }}
            />
          </div>
        </div>
        
        {/* Message Field - Full Width */}
        <div style={{ marginBottom: "2.5rem", width: "100%" }}>
          <label style={{
            display: "block",
            marginBottom: "0.8rem",
            color: "rgba(255,255,255,0.9)",
            fontWeight: "600",
            fontSize: "0.95rem"
          }}>
            Your Message *
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            required
            rows="6"
            placeholder="Tell us about your fitness goals and how we can help..."
            style={{
              width: "100%",
              padding: "1.2rem",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "12px",
              color: "white",
              fontSize: "1rem",
              resize: "vertical",
              transition: "all 0.3s ease",
              lineHeight: "1.5",
              boxSizing: "border-box",
              fontFamily: "inherit",
              display: "block"
            }}
          />
        </div>
        
        {/* Submit Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.98 }}
          style={{
            width: "100%",
            padding: "1.3rem",
            background: "linear-gradient(135deg, #ff8800, #ff5500)",
            border: "none",
            borderRadius: "12px",
            color: "white",
            fontSize: "1.1rem",
            fontWeight: "700",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.8rem",
            boxShadow: "0 10px 30px rgba(255,136,0,0.3)",
            position: "relative",
            overflow: "hidden",
            marginTop: "1rem"
          }}
        >
          {/* Button Glow Effect */}
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "50%",
              height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
              transform: "skewX(-20deg)"
            }}
          />
          <FaPaperPlane />
          Send Message
        </motion.button>
        
        {/* Form Footer */}
        <div style={{
          marginTop: "1.5rem",
          textAlign: "center",
          color: "rgba(255,255,255,0.6)",
          fontSize: "0.85rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem"
        }}>
          <FaCheckCircle style={{ color: "#4caf50", fontSize: "1rem" }} />
          Your information is secure and will never be shared with third parties
        </div>
      </motion.form>
    </motion.div>
  </div>
</section>

      {/* ================= FAQ SECTION ================= */}
      <section style={{ padding: "6rem 2rem", maxWidth: "1000px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 2, -2, 0]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              display: "inline-block",
              padding: "0.6rem 1.8rem",
              background: "linear-gradient(135deg, rgba(255,136,0,0.15), rgba(156,39,176,0.15))",
              borderRadius: "50px",
              border: "1px solid rgba(255,136,0,0.3)",
              marginBottom: "1.5rem",
              backdropFilter: "blur(10px)"
            }}
          >
            <span style={{ color: "#ff8800", fontWeight: "700", fontSize: "0.9rem", letterSpacing: "2px" }}>
              FREQUENTLY ASKED
            </span>
          </motion.div>
          
          <h2 style={{ 
            fontSize: "clamp(2.5rem, 5vw, 3.5rem)", 
            fontWeight: "800",
            background: "linear-gradient(135deg, #ffae00, #ff8800, #9c27b0)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "1rem"
          }}>
            Common Questions Answered
          </h2>
          
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            style={{
              height: "3px",
              background: "linear-gradient(90deg, transparent, #ff8800, transparent)",
              margin: "1.5rem auto 0",
              borderRadius: "2px"
            }}
          />
        </motion.div>
        
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
                borderRadius: "20px",
                marginBottom: "1rem",
                overflow: "hidden",
                border: "1px solid rgba(255, 136, 0, 0.1)",
                backdropFilter: "blur(10px)"
              }}
            >
              <motion.button
                onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
                whileHover={{ background: "rgba(255, 136, 0, 0.1)" }}
                style={{
                  width: "100%",
                  padding: "1.8rem 2rem",
                  background: "transparent",
                  border: "none",
                  color: "white",
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  textAlign: "left",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  position: "relative"
                }}
              >
                <span style={{ paddingRight: "2rem" }}>{faq.question}</span>
                <motion.div
                  animate={{ rotate: activeFAQ === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    width: "30px",
                    height: "30px",
                    background: activeFAQ === index ? "#ff8800" : "rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  {activeFAQ === index ? <FaChevronUp /> : <FaChevronDown />}
                </motion.div>
              </motion.button>
              
              <motion.div
                initial={false}
                animate={{ 
                  height: activeFAQ === index ? "auto" : 0,
                  opacity: activeFAQ === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                style={{ overflow: "hidden" }}
              >
                <div style={{ 
                  padding: "0 2rem 2rem 2rem",
                  color: "rgba(255,255,255,0.7)",
                  lineHeight: "1.6",
                  fontSize: "1rem"
                }}>
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section style={{ 
        padding: "8rem 2rem", 
        background: "radial-gradient(circle at 50% 50%, rgba(255,136,0,0.05) 0%, transparent 70%)",
        position: "relative"
      }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "4rem", position: "relative", zIndex: 1 }}
        >
          <h2 style={{ 
            fontSize: "clamp(2.5rem, 5vw, 3.5rem)", 
            fontWeight: "800",
            background: "linear-gradient(135deg, #ff8800, #ff5500, #9c27b0)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "1rem"
          }}>
            Members Love Us
          </h2>
          <p style={{ 
            maxWidth: "600px", 
            margin: "0 auto", 
            color: "rgba(255,255,255,0.7)",
            fontSize: "1.1rem"
          }}>
            See what our community has to say about their Fitzo Fitness experience
          </p>
        </motion.div>
        
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "2rem",
          maxWidth: "1200px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1
        }}>
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -15, scale: 1.02 }}
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
                padding: "2.5rem",
                borderRadius: "24px",
                border: "1px solid rgba(255, 136, 0, 0.1)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                position: "relative",
                overflow: "hidden"
              }}
            >
              {/* Quote Mark */}
              <div style={{
                position: "absolute",
                top: "1.5rem",
                right: "1.5rem",
                fontSize: "3rem",
                color: "rgba(255,136,0,0.2)",
                opacity: 0.5
              }}>
                "
              </div>
              
              {/* Avatar & Info */}
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: `url(${testimonial.avatar}) center/cover`,
                    border: "2px solid #ff8800"
                  }}
                />
                <div>
                  <h4 style={{
                    color: "#ffae00",
                    margin: "0 0 0.25rem 0",
                    fontWeight: "700"
                  }}>
                    {testimonial.name}
                  </h4>
                  <p style={{
                    color: "rgba(255,255,255,0.6)",
                    margin: 0,
                    fontSize: "0.9rem"
                  }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
              
              {/* Rating */}
              <div style={{
                display: "flex",
                gap: "0.2rem",
                marginBottom: "1.5rem"
              }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ delay: i * 0.1, type: "spring" }}
                    viewport={{ once: true }}
                  >
                    <FaStar style={{ color: "#ffae00", fontSize: "1.2rem" }} />
                  </motion.div>
                ))}
              </div>
              
              {/* Content */}
              <p style={{
                color: "rgba(255,255,255,0.9)",
                lineHeight: "1.6",
                fontStyle: "italic",
                margin: 0,
                fontSize: "1.05rem",
                position: "relative",
                zIndex: 1
              }}>
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= SOCIAL MEDIA ================= */}
      <section style={{ padding: "6rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <h2 style={{ 
            fontSize: "clamp(2.5rem, 5vw, 3.5rem)", 
            fontWeight: "800",
            background: "linear-gradient(135deg, #e72c74, #ff8800)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "1rem"
          }}>
            Join Our Community
          </h2>
          <p style={{ 
            maxWidth: "600px", 
            margin: "0 auto", 
            color: "rgba(255,255,255,0.7)",
            fontSize: "1.1rem"
          }}>
            Follow us for daily inspiration, fitness tips, and exclusive content
          </p>
        </motion.div>
        
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "2rem",
          flexWrap: "wrap"
        }}>
          {[
            { icon: <FaFacebookF />, label: "Facebook", color: "#1877F2", followers: "15K+" },
            { icon: <FaTwitter />, label: "Twitter", color: "#1DA1F2", followers: "12K+" },
            { icon: <FaInstagram />, label: "Instagram", color: "#E4405F", followers: "25K+" },
            { icon: <FaLinkedinIn />, label: "LinkedIn", color: "#0A66C2", followers: "8K+" }
          ].map((social, index) => (
            <motion.a
              key={index}
              href="#"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
              viewport={{ once: true }}
              whileHover={{ y: -15, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "2.5rem",
                background: "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
                borderRadius: "24px",
                border: `1px solid ${social.color}30`,
                textDecoration: "none",
                width: "160px",
                backdropFilter: "blur(20px)",
                position: "relative",
                overflow: "hidden"
              }}
            >
              {/* Animated Background */}
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                style={{
                  position: "absolute",
                  width: "100px",
                  height: "100px",
                  background: `radial-gradient(circle, ${social.color}20 0%, transparent 70%)`,
                  borderRadius: "50%",
                  top: "-30px",
                  right: "-30px"
                }}
              />
              
              <div style={{
                fontSize: "2.5rem",
                color: social.color,
                marginBottom: "1rem",
                filter: "drop-shadow(0 0 20px rgba(255,255,255,0.1))"
              }}>
                {social.icon}
              </div>
              
              <span style={{
                color: "white",
                fontWeight: "700",
                fontSize: "1.1rem",
                marginBottom: "0.5rem"
              }}>
                {social.label}
              </span>
              
              <span style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "0.85rem"
              }}>
                {social.followers} followers
              </span>
            </motion.a>
          ))}
        </div>
      </section>

      {/* ================= LIVE CHAT WIDGET ================= */}
      {showChat ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 100 }}
          style={{
            position: "fixed",
            bottom: "100px",
            right: "30px",
            width: "380px",
            background: "linear-gradient(135deg, rgba(20,20,20,0.95), rgba(10,10,10,0.95))",
            borderRadius: "24px",
            border: "1px solid rgba(255, 136, 0, 0.3)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
            backdropFilter: "blur(30px)",
            zIndex: 1000,
            overflow: "hidden"
          }}
        >
          {/* Chat Header */}
          <div style={{
            background: "linear-gradient(135deg, #ff8800, #ff5500)",
            padding: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            position: "relative",
            overflow: "hidden"
          }}>
            {/* Animated Background */}
            <motion.div
              animate={{ 
                x: ["-100%", "200%"],
                rotate: [0, 360]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)"
              }}
            />
            
            <div style={{
              width: "45px",
              height: "45px",
              background: "white",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ff8800",
              fontSize: "1.3rem",
              zIndex: 1
            }}>
              <FaCommentDots />
            </div>
            <div style={{ zIndex: 1 }}>
              <h4 style={{ color: "white", margin: 0, fontWeight: "800", fontSize: "1.1rem" }}>
                Live Support
              </h4>
              <motion.div
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <div style={{
                  width: "8px",
                  height: "8px",
                  background: "#4caf50",
                  borderRadius: "50%"
                }} />
                <p style={{ color: "rgba(255,255,255,0.9)", margin: 0, fontSize: "0.8rem" }}>
                  Online • Responds in minutes
                </p>
              </motion.div>
            </div>
            <motion.button
              onClick={() => setShowChat(false)}
              whileHover={{ scale: 1.2, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              style={{
                marginLeft: "auto",
                background: "rgba(255,255,255,0.2)",
                border: "none",
                color: "white",
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                cursor: "pointer",
                fontSize: "1rem",
                zIndex: 1
              }}
            >
              ✕
            </motion.button>
          </div>
          
          {/* Chat Body */}
          <div style={{ padding: "1.5rem", height: "350px", overflowY: "auto" }}>
            {/* Welcome Message */}
            <div style={{ marginBottom: "1.5rem" }}>
              <div style={{
                background: "rgba(255, 136, 0, 0.15)",
                padding: "1rem 1.2rem",
                borderRadius: "18px 18px 18px 4px",
                maxWidth: "85%",
                marginBottom: "1rem"
              }}>
                <p style={{ margin: "0 0 0.5rem 0", color: "rgba(255,255,255,0.95)", fontWeight: "600" }}>
                  👋 Hello! I'm Alex, your Fitzo assistant
                </p>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.8)", fontSize: "0.9rem" }}>
                  How can I help you today? You can ask about memberships, schedules, or any fitness-related questions!
                </p>
              </div>
            </div>
            
            {/* Quick Replies */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1rem" }}>
              {["Membership Plans", "Personal Training", "Class Schedule", "Nutrition", "Facilities", "Pricing"].map((option, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "0.6rem 1rem",
                    background: "rgba(255, 136, 0, 0.1)",
                    border: "1px solid rgba(255, 136, 0, 0.3)",
                    borderRadius: "20px",
                    color: "#ffae00",
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    whiteSpace: "nowrap"
                  }}
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </div>
          
          {/* Chat Input */}
          <div style={{ 
            padding: "1.2rem", 
            borderTop: "1px solid rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.02)"
          }}>
            <div style={{ display: "flex", gap: "0.8rem" }}>
              <input
                type="text"
                placeholder="Type your message here..."
                style={{
                  flex: 1,
                  padding: "0.9rem 1.2rem",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                  color: "white",
                  fontSize: "0.95rem"
                }}
              />
              <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "0.9rem 1.5rem",
                  background: "linear-gradient(135deg, #ff8800, #ff5500)",
                  border: "none",
                  borderRadius: "12px",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontWeight: "600"
                }}
              >
                Send <FaPaperPlane />
              </motion.button>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.button
          onClick={() => setShowChat(true)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.15, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          style={{
            position: "fixed",
            bottom: "30px",
            right: "30px",
            width: "65px",
            height: "65px",
            background: "linear-gradient(135deg, #ff8800, #ff5500)",
            border: "none",
            borderRadius: "50%",
            color: "white",
            fontSize: "1.5rem",
            cursor: "pointer",
            boxShadow: "0 15px 40px rgba(255, 136, 0, 0.5)",
            zIndex: 999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <FaCommentDots />
        </motion.button>
      )}

      <Footer />
    </div>
  );
}
