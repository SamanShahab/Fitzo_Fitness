import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight, ChevronLeft, Mail, Heart, Clock, User, Eye } from 'lucide-react';
import Footer from '../components/Footer';

// Global Styles for Animations
const animationStyles = `
  @keyframes glassCrack {
    0% {
      clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
      opacity: 1;
    }
    10% {
      clip-path: polygon(5% 0, 100% 0, 95% 100%, 0 95%);
    }
    20% {
      clip-path: polygon(0 5%, 98% 0, 100% 98%, 2% 100%);
    }
    30% {
      clip-path: polygon(3% 2%, 100% 5%, 97% 100%, 0 97%);
    }
    40% {
      clip-path: polygon(0 0, 100% 3%, 100% 100%, 5% 98%);
    }
    50% {
      clip-path: polygon(8% 0, 100% 8%, 92% 100%, 0 92%);
    }
    60% {
      clip-path: polygon(2% 4%, 98% 0, 100% 96%, 3% 100%);
    }
    100% {
      clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
      opacity: 1;
    }
  }

  @keyframes smokeSpread {
    0% {
      transform: translate(-50%, 0) scale(0.5);
      opacity: 0;
    }
    30% {
      opacity: 1;
    }
    100% {
      transform: translate(-50%, -200px) scale(2);
      opacity: 0;
    }
  }

  @keyframes smokeFloat1 {
    0% {
      transform: translateX(0) translateY(0) scale(1);
      opacity: 0;
    }
    20% {
      opacity: 1;
    }
    80% {
      opacity: 0.6;
    }
    100% {
      transform: translateX(150px) translateY(-300px) scale(1.5);
      opacity: 0;
    }
  }

  @keyframes smokeFloat2 {
    0% {
      transform: translateX(0) translateY(0) scale(1);
      opacity: 0;
    }
    20% {
      opacity: 1;
    }
    80% {
      opacity: 0.5;
    }
    100% {
      transform: translateX(-180px) translateY(-350px) scale(1.8);
      opacity: 0;
    }
  }

  @keyframes smokeBurst {
    0% {
      transform: translate(-50%, 0) scale(0.3);
      opacity: 0;
    }
    25% {
      opacity: 1;
    }
    75% {
      opacity: 0.5;
    }
    100% {
      transform: translate(-50%, -250px) scale(2.2);
      opacity: 0;
    }
  }

  @keyframes glassShine {
    0% {
      opacity: 0;
    }
    50% {
      opacity: 0.8;
    }
    100% {
      opacity: 0;
    }
  }

  @keyframes titleReveal {
    0% {
      opacity: 0;
      filter: blur(10px);
      transform: scale(0.8);
    }
    40% {
      opacity: 0;
    }
    100% {
      opacity: 1;
      filter: blur(0);
      transform: scale(1);
    }
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = animationStyles;
  document.head.appendChild(style);
}

const Blogs = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [email, setEmail] = useState('');

  // Mock Blog Data
  const blogs = [
    {
      id: 1,
      title: 'Top 10 Home Workouts for Beginners',
      category: 'workout',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=300&fit=crop',
      description: 'Learn the best home exercises that require no equipment. Perfect for starting your fitness journey.',
      author: 'John Fitness',
      date: '2024-01-15',
      views: 5200,
      featured: true,
      content: 'Complete guide to home workouts with step-by-step instructions and modifications.'
    },
    {
      id: 2,
      title: 'Complete Guide to Balanced Nutrition',
      category: 'nutrition',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=300&fit=crop',
      description: 'Master the basics of nutrition and learn how to eat for your fitness goals.',
      author: 'Sarah Nutrition',
      date: '2024-01-10',
      views: 4800,
      featured: true,
      content: 'Comprehensive nutrition guide covering macros, micros, and meal planning.'
    },
    {
      id: 3,
      title: 'Fast Weight Loss Tips',
      category: 'weight-loss',
      image: 'https://images.unsplash.com/photo-1470124396910-3f6899d6d7f3?w=500&h=300&fit=crop',
      description: 'Proven strategies to lose weight without losing your health.',
      author: 'Mike Trainer',
      date: '2024-01-08',
      views: 6500,
      featured: false,
      content: 'Science-backed weight loss strategies that actually work.'
    },
    {
      id: 4,
      title: 'Mental Health & Fitness Connection',
      category: 'mental-health',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop',
      description: 'Discover how exercise improves your mental wellbeing.',
      author: 'Emma Wellness',
      date: '2024-01-05',
      views: 3900,
      featured: false,
      content: 'The science behind how fitness impacts mental health positively.'
    },
    {
      id: 5,
      title: '30-Day Fitness Challenge',
      category: 'challenges',
      image: 'https://images.unsplash.com/photo-1552258987-868a109395cf?w=500&h=300&fit=crop',
      description: 'Join our exclusive 30-day challenge and transform your body.',
      author: 'Challenge Team',
      date: '2024-01-01',
      views: 7200,
      featured: false,
      content: 'Complete 30-day workout program with daily challenges.'
    },
    {
      id: 6,
      title: 'Transformation Story: From Zero to Hero',
      category: 'success-stories',
      image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=500&h=300&fit=crop',
      description: 'Inspiring journey of someone who changed their life through fitness.',
      author: 'Success Stories',
      date: '2023-12-28',
      views: 8100,
      featured: false,
      content: 'Real transformation story with before and after results.'
    },
    {
      id: 7,
      title: 'Best Workout Routine for Weight Loss',
      category: 'workout',
      image: 'https://images.unsplash.com/photo-1574680178050-55c6a6be6351?w=500&h=300&fit=crop',
      description: 'Effective workout plan specifically designed for weight loss.',
      author: 'John Fitness',
      date: '2023-12-25',
      views: 5900,
      featured: false,
      content: 'HIIT and cardio combined workout plan for maximum results.'
    },
    {
      id: 8,
      title: 'Protein Rich Foods You Must Try',
      category: 'nutrition',
      image: 'https://images.unsplash.com/photo-1609026743166-8f84f62eaa9c?w=500&h=300&fit=crop',
      description: 'Top protein-rich foods to boost your muscle growth.',
      author: 'Sarah Nutrition',
      date: '2023-12-22',
      views: 4500,
      featured: false,
      content: 'Complete list of healthy protein sources with nutritional info.'
    },
  ];

  const categories = [
    { id: 'all', label: '🏠 All' },
    { id: 'workout', label: '💪 Workout' },
    { id: 'nutrition', label: '🥗 Nutrition' },
    { id: 'weight-loss', label: '⚖️ Weight Loss' },
    { id: 'mental-health', label: '🧠 Mental Health' },
    { id: 'challenges', label: '🎯 Challenges' },
    { id: 'success-stories', label: '⭐ Success Stories' },
  ];

  const filteredBlogs = blogs.filter(blog => {
    const matchesCategory = activeCategory === 'all' || blog.category === activeCategory;
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredBlogs = blogs.filter(blog => blog.featured);
  const popularBlogs = blogs.sort((a, b) => b.views - a.views).slice(0, 4);

  const sliderVariants = {
    enter: { opacity: 0, x: 1000 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -1000 }
  };

  const nextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % featuredBlogs.length);
  };

  const prevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + featuredBlogs.length) % featuredBlogs.length);
  };

  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    alert(`Thank you for signing up: ${email}`);
    setEmail('');
  };

  return (
    <div style={{ background: 'linear-gradient(135deg, #000000 0%, #000000 50%, #000000 100%)', minHeight: '100vh', color: '#fff' }}>
      {/* Navbar is provided by the app shell (App.jsx). Removed duplicate here. */}


      {/* 🎨 Blogs Heading with Advanced Glass Break & Smoke Effect */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          textAlign: 'center',
          padding: '60px 20px 40px',
          position: 'relative',
          overflow: 'visible',
        }}
      >
        {/* Main Smoke Base - Orange/Red */}
        <motion.div
          animate={{ y: [-20, -40, -20] }}
          transition={{ duration: 5, repeat: Infinity }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(233, 136, 71, 0.4), rgba(233, 136, 71, 0.1), transparent)',
            borderRadius: '50%',
            filter: 'blur(80px)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />

        {/* Smoke Spread 1 - Purple */}
        <motion.div
          animate={{
            y: [-60, -300],
            x: [0, 120],
            opacity: [0.8, 0],
            scale: [1, 2],
          }}
          transition={{ duration: 3.5, delay: 0.3, repeat: Infinity, repeatDelay: 1 }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '400px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(194, 148, 202, 0.5), rgba(194, 148, 202, 0.1), transparent)',
            borderRadius: '50%',
            filter: 'blur(70px)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        {/* Smoke Spread 2 - Cyan */}
        <motion.div
          animate={{
            y: [-80, -350],
            x: [0, -140],
            opacity: [0.7, 0],
            scale: [1, 1.8],
          }}
          transition={{ duration: 3.8, delay: 0.6, repeat: Infinity, repeatDelay: 1.2 }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '420px',
            height: '320px',
            background: 'radial-gradient(circle, rgba(100, 200, 255, 0.4), rgba(100, 200, 255, 0.08), transparent)',
            borderRadius: '50%',
            filter: 'blur(75px)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        {/* Smoke Spread 3 - Pink */}
        <motion.div
          animate={{
            y: [-50, -280],
            x: [0, 90],
            opacity: [0.6, 0],
            scale: [0.8, 1.9],
          }}
          transition={{ duration: 4, delay: 0.9, repeat: Infinity, repeatDelay: 1.1 }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '380px',
            height: '280px',
            background: 'radial-gradient(circle, rgba(255, 51, 153, 0.35), rgba(255, 51, 153, 0.05), transparent)',
            borderRadius: '50%',
            filter: 'blur(72px)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        {/* Upper Haze - Green tint */}
        <motion.div
          animate={{
            y: [-100, -400],
            opacity: [0.3, 0],
            scale: [1, 2.5],
          }}
          transition={{ duration: 4.2, delay: 1.2, repeat: Infinity, repeatDelay: 1.3 }}
          style={{
            position: 'absolute',
            top: '40%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '500px',
            height: '350px',
            background: 'radial-gradient(ellipse, rgba(76, 255, 180, 0.2), rgba(76, 255, 180, 0.02), transparent)',
            borderRadius: '50%',
            filter: 'blur(85px)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />

        {/* Glass Break Overlay - Black breaking effect */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100%',
            height: '100%',
            zIndex: 50,
            pointerEvents: 'none',
            animation: 'glassCrack 0.8s ease-out 0s, glassShine 0.6s ease-out 0.2s',
          }}
        >
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '95%',
            height: '95%',
            background: '#000000',
            borderRadius: '15px',
            boxShadow: 'inset 0 0 30px rgba(233, 136, 71, 0.3)',
          }} />
        </motion.div>

        {/* Shine Effect after break */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.2, delay: 1.3 }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '90%',
            height: '90%',
            background: 'linear-gradient(135deg, transparent 0%, rgba(233, 136, 71, 0.3) 50%, transparent 100%)',
            borderRadius: '15px',
            zIndex: 51,
            pointerEvents: 'none',
          }}
        />

        {/* Main Title with reveal animation */}
        <motion.h1
          initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.8 }}
          animate={{ opacity: 1, filter: 'blur(0)', scale: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          style={{
            fontSize: '4rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #fa1d00 0%, #ff6b6b 25%, #e98847 50%, #c294ca 75%, #ff0095 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            background: 'linear-gradient(90deg, #fa1d00 0%, #e98847 25%, #c294ca 50%, #4cc0b4 75%, #ff0095 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundSize: '200% 100%',
            margin: '0 0 20px 0',
            position: 'relative',
            zIndex: 2,
            letterSpacing: '2px',
            textShadow: '0 0 20px rgba(233, 136, 71, 0.4), 0 0 40px rgba(194, 148, 202, 0.2)',
            filter: 'drop-shadow(0 0 10px rgba(255, 51, 153, 0.3))',
          }}
        >
          FITNESS BLOGS
        </motion.h1>

        {/* Subtitle with fade in */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.1 }}
          style={{
            fontSize: '1.2rem',
            background: 'linear-gradient(135deg, #b0b0ff, #4cc0b4, #e98847)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '0px',
            position: 'relative',
            zIndex: 2,
            fontStyle: 'italic',
            fontWeight: '600',
          }}
        >
          Discover expert fitness tips, nutrition guides, and success stories
        </motion.p>

        {/* Accent particles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [-100, -400],
              x: [Math.sin(i) * 200, Math.sin(i) * 400],
              opacity: [0.5, 0],
            }}
            transition={{ duration: 3 + i * 0.3, delay: 0.5 + i * 0.2, repeat: Infinity, repeatDelay: 2 }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: `hsl(${i * 72}, 100%, 50%)`,
              filter: 'blur(8px)',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          />
        ))}
      </motion.div>

      {/* 📸 Image Slider Section - Enhanced & Stylish */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          padding: '50px 20px',
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        <div style={{ 
          position: 'relative', 
          borderRadius: '25px', 
          overflow: 'hidden',
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(233, 136, 71, 0.2)',
          boxShadow: '0 0 50px rgba(233, 136, 71, 0.1), 0 0 100px rgba(194, 148, 202, 0.05)',
        }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlideIndex}
              variants={sliderVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              style={{
                position: 'relative',
                width: '100%',
                height: '450px',
                borderRadius: '23px',
                overflow: 'hidden',
              }}
            >
              <img
                src={featuredBlogs[currentSlideIndex]?.image}
                alt={featuredBlogs[currentSlideIndex]?.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              
              {/* Image overlay with gradient */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.7) 100%)',
                pointerEvents: 'none',
              }}/>

              {/* Content overlay - Stylish */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 50%, transparent 100%)',
                  padding: '50px 40px 40px',
                  color: '#fff',
                }}>
                <motion.h3 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  style={{ 
                    margin: '0 0 15px 0', 
                    fontSize: '2.2rem', 
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, #e98847 0%, #c294ca 50%, #ff0095 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                  {featuredBlogs[currentSlideIndex]?.title}
                </motion.h3>
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  style={{ 
                    margin: 0, 
                    color: '#b0b0ff', 
                    fontSize: '1.1rem',
                    lineHeight: '1.6',
                  }}>
                  {featuredBlogs[currentSlideIndex]?.description}
                </motion.p>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls - Enhanced & Stylish */}
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(233, 136, 71, 0.8)' }}
            whileTap={{ scale: 0.95 }}
            onClick={prevSlide}
            style={{
              position: 'absolute',
              left: '25px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(0, 0, 0, 0.6)',
              border: '2px solid rgba(233, 136, 71, 0.5)',
              color: '#fff',
              padding: '15px 18px',
              borderRadius: '50%',
              cursor: 'pointer',
              zIndex: 10,
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(233, 136, 71, 0.2)',
            }}
          >
            <ChevronLeft size={24} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(233, 136, 71, 0.8)' }}
            whileTap={{ scale: 0.95 }}
            onClick={nextSlide}
            style={{
              position: 'absolute',
              right: '25px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(0, 0, 0, 0.6)',
              border: '2px solid rgba(233, 136, 71, 0.5)',
              color: '#fff',
              padding: '15px 18px',
              borderRadius: '50%',
              cursor: 'pointer',
              zIndex: 10,
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(233, 136, 71, 0.2)',
            }}
          >
            <ChevronRight size={24} />
          </motion.button>

          {/* Slider Indicators - Stylish */}
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '10px',
            zIndex: 10,
            background: 'rgba(0, 0, 0, 0.4)',
            padding: '10px 20px',
            borderRadius: '50px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(233, 136, 71, 0.3)',
          }}>
            {featuredBlogs.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                style={{
                  width: idx === currentSlideIndex ? '40px' : '12px',
                  height: '12px',
                  borderRadius: '6px',
                  border: idx === currentSlideIndex ? '2px solid #fff' : 'none',
                  background: idx === currentSlideIndex 
                    ? 'linear-gradient(135deg, #e98847 0%, #c294ca 100%)' 
                    : 'rgba(255, 255, 255, 0.4)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: idx === currentSlideIndex ? '0 0 15px rgba(233, 136, 71, 0.5)' : 'none',
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* 🏷️ Blog Categories (Horizontal Tabs) - Enhanced */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: '40px 20px',
          background: 'rgba(0, 0, 0, 0.3)',
          borderTop: '1px solid rgba(233, 136, 71, 0.1)',
          borderBottom: '1px solid rgba(233, 136, 71, 0.1)',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            gap: '12px',
            overflowX: 'auto',
            paddingBottom: '10px',
            scrollBehavior: 'smooth',
          }}>
            {categories.map(cat => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                style={{
                  padding: '12px 28px',
                  borderRadius: '30px',
                  border: activeCategory === cat.id ? '2px solid #e98847' : '2px solid rgba(233, 136, 71, 0.3)',
                  background: activeCategory === cat.id 
                    ? 'linear-gradient(135deg, rgba(233, 136, 71, 0.3), rgba(194, 148, 202, 0.15))' 
                    : 'rgba(255, 255, 255, 0.03)',
                  color: '#fff',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  fontWeight: '600',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)',
                  boxShadow: activeCategory === cat.id ? '0 0 15px rgba(233, 136, 71, 0.2)' : 'none',
                }}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 🌟 Featured Blogs Section - Enhanced with Smoke Effect */}
      {activeCategory === 'all' && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          style={{
            padding: '80px 20px',
            maxWidth: '1200px',
            margin: '0 auto',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background smoke effects for featured section */}
          <motion.div
            animate={{ y: [0, -30], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 6, repeat: Infinity }}
            style={{
              position: 'absolute',
              top: '-200px',
              left: '10%',
              width: '300px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(233, 136, 71, 0.3), transparent)',
              borderRadius: '50%',
              filter: 'blur(80px)',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          />

          <motion.div
            animate={{ y: [0, -40], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 7, delay: 1, repeat: Infinity }}
            style={{
              position: 'absolute',
              top: '-150px',
              right: '15%',
              width: '320px',
              height: '320px',
              background: 'radial-gradient(circle, rgba(194, 148, 202, 0.25), transparent)',
              borderRadius: '50%',
              filter: 'blur(85px)',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          />

          <motion.div
            animate={{ y: [0, -35], opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: 6.5, delay: 0.5, repeat: Infinity }}
            style={{
              position: 'absolute',
              bottom: '-100px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '350px',
              height: '350px',
              background: 'radial-gradient(circle, rgba(76, 255, 180, 0.2), transparent)',
              borderRadius: '50%',
              filter: 'blur(90px)',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          />

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              fontSize: '2.8rem',
              fontWeight: '800',
              marginBottom: '50px',
              background: 'linear-gradient(135deg, #e98847 0%, #c294ca 50%, #4cc0b4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              position: 'relative',
              zIndex: 1,
              textAlign: 'center',
              letterSpacing: '1px',
              textShadow: '0 0 20px rgba(233, 136, 71, 0.15)',
            }}>
            ⭐ Featured Blogs
          </motion.h2>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '30px',
            position: 'relative',
            zIndex: 1,
          }}>
            {featuredBlogs.map((blog, idx) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -15, boxShadow: '0 20px 40px rgba(233, 136, 71, 0.2)' }}
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  background: 'rgba(255, 255, 255, 0.07)',
                  backdropFilter: 'blur(15px)',
                  border: '2px solid rgba(233, 136, 71, 0.25)',
                  cursor: 'pointer',
                  transition: 'all 0.4s ease',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                }}
              >
                <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                  <motion.img 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    src={blog.image} 
                    alt={blog.title} 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                    }} 
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)',
                    pointerEvents: 'none',
                  }}/>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      background: 'linear-gradient(135deg, #e98847 0%, #c294ca 100%)',
                      color: '#fff',
                      padding: '8px 16px',
                      borderRadius: '25px',
                      fontSize: '0.85rem',
                      fontWeight: '700',
                      backdropFilter: 'blur(10px)',
                      boxShadow: '0 0 20px rgba(233, 136, 71, 0.4)',
                    }}>
                    FEATURED ⭐
                  </motion.div>
                </div>
                
                <div style={{ padding: '28px' }}>
                  <motion.h3 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    style={{ 
                      margin: '0 0 12px 0', 
                      fontSize: '1.35rem', 
                      fontWeight: '700', 
                      background: 'linear-gradient(135deg, #fff 0%, #b0b0ff 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}>
                    {blog.title}
                  </motion.h3>
                  
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.15 }}
                    style={{ 
                      margin: '0 0 18px 0', 
                      color: '#b0b0ff', 
                      lineHeight: '1.7',
                      fontSize: '0.95rem',
                    }}>
                    {blog.description}
                  </motion.p>

                  <motion.button
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      background: 'linear-gradient(135deg, #e98847 0%, #c294ca 100%)',
                      border: 'none',
                      color: '#fff',
                      padding: '12px 24px',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '0.95rem',
                      boxShadow: '0 5px 15px rgba(233, 136, 71, 0.3)',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Read More <ChevronRight size={18} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 📰 Latest Blogs Section - Enhanced with Smoke Effect */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: '80px 20px',
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        {/* Background smoke elements */}
        <motion.div
          animate={{ y: [0, -50], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{
            position: 'absolute',
            top: '-150px',
            left: '20%',
            width: '280px',
            height: '280px',
            background: 'radial-gradient(circle, rgba(100, 200, 255, 0.25), transparent)',
            borderRadius: '50%',
            filter: 'blur(80px)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />

        <motion.div
          animate={{ y: [0, -45], opacity: [0.15, 0.45, 0.15] }}
          transition={{ duration: 7.5, delay: 1.5, repeat: Infinity }}
          style={{
            position: 'absolute',
            bottom: '-150px',
            right: '25%',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(255, 51, 153, 0.2), transparent)',
            borderRadius: '50%',
            filter: 'blur(85px)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            fontSize: '2.8rem',
            fontWeight: '800',
            marginBottom: '50px',
            background: 'linear-gradient(135deg, #e98847 0%, #4cc0b4 50%, #00bfff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            letterSpacing: '1px',
          }}>
          📰 Latest Blogs
        </motion.h2>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: '28px',
          position: 'relative',
          zIndex: 1,
        }}>
          {filteredBlogs.map((blog, idx) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -12, boxShadow: '0 20px 50px rgba(100, 200, 255, 0.15)' }}
              style={{
                borderRadius: '18px',
                overflow: 'hidden',
                background: 'rgba(255, 255, 255, 0.06)',
                backdropFilter: 'blur(15px)',
                border: '2px solid rgba(100, 200, 255, 0.15)',
                cursor: 'pointer',
                transition: 'all 0.4s ease',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
              }}
            >
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                <motion.img 
                  whileHover={{ scale: 1.12 }}
                  transition={{ duration: 0.4 }}
                  src={blog.image} 
                  alt={blog.title} 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                  }} 
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.5) 100%)',
                  pointerEvents: 'none',
                }}/>
              </div>

              <div style={{ padding: '26px' }}>
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '16px', 
                    marginBottom: '15px', 
                    fontSize: '0.85rem',
                    background: 'rgba(100, 200, 255, 0.08)',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    border: '1px solid rgba(100, 200, 255, 0.2)',
                  }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#4cc0b4' }}>
                    <Clock size={16} />
                    {new Date(blog.date).toLocaleDateString()}
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '6px',
                    color: '#b0b0ff',
                    background: 'rgba(233, 136, 71, 0.2)',
                    padding: '4px 10px',
                    borderRadius: '8px',
                  }}>
                    <Eye size={16} />
                    {blog.views.toLocaleString()}
                  </div>
                </motion.div>

                <motion.h3 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  style={{ 
                    margin: '0 0 12px 0', 
                    fontSize: '1.25rem', 
                    fontWeight: '700', 
                    color: '#fff', 
                    lineHeight: '1.5',
                    background: 'linear-gradient(135deg, #fff 0%, #b0b0ff 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                  {blog.title}
                </motion.h3>

                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  style={{ 
                    margin: '0 0 18px 0', 
                    color: '#888', 
                    fontSize: '0.95rem', 
                    lineHeight: '1.6',
                  }}>
                  {blog.description}
                </motion.p>

                <motion.button
                  whileHover={{ x: 5, backgroundColor: '#00bfff', color: '#000' }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    background: 'transparent',
                    border: '2px solid #00bfff',
                    color: '#00bfff',
                    padding: '10px 20px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontWeight: '700',
                    fontSize: '0.95rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 0 15px rgba(0, 191, 255, 0.2)',
                  }}
                >
                  Read More <ChevronRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              textAlign: 'center',
              padding: '80px 20px',
              color: '#b0b0ff',
              fontSize: '1.2rem',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🔍 No blogs found matching your search. Try a different keyword!
            </motion.div>
          </motion.div>
        )}
      </motion.div>

      {/* 🔥 Popular Blogs Section - Enhanced */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: '80px 20px',
          background: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, rgba(20,20,30,0.2) 100%)',
          borderTop: '2px solid rgba(233, 136, 71, 0.2)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background elements */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            top: '-200px',
            right: '-200px',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(194, 148, 202, 0.15), transparent)',
            borderRadius: '50%',
            filter: 'blur(80px)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              fontSize: '2.8rem',
              fontWeight: '800',
              marginBottom: '50px',
              background: 'linear-gradient(135deg, #c294ca 0%, #e98847 50%, #00bfff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '1px',
            }}>
            🔥 Most Popular
          </motion.h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {popularBlogs.map((blog, idx) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ x: 8, boxShadow: '0 15px 40px rgba(233, 136, 71, 0.25)' }}
                style={{
                  padding: '24px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, rgba(233, 136, 71, 0.12) 0%, rgba(194, 148, 202, 0.08) 100%)',
                  border: '2px solid rgba(233, 136, 71, 0.25)',
                  cursor: 'pointer',
                  backdrop: 'blur(10px)',
                  transition: 'all 0.4s ease',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #e98847 0%, #c294ca 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '800',
                      fontSize: '1.3rem',
                      color: '#fff',
                      boxShadow: '0 0 20px rgba(233, 136, 71, 0.4)',
                    }}>
                    #{idx + 1}
                  </motion.div>
                  <div>
                    <p style={{ margin: 0, color: '#4cc0b4', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Top Pick
                    </p>
                    <p style={{ margin: '4px 0 0 0', color: '#b0b0ff', fontSize: '0.95rem', fontWeight: '600' }}>
                      {blog.views.toLocaleString()} views
                    </p>
                  </div>
                </div>
                <motion.h4 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  style={{ 
                    margin: '0 0 12px 0', 
                    fontSize: '1.2rem', 
                    fontWeight: '800', 
                    color: '#fff', 
                    lineHeight: '1.5',
                    background: 'linear-gradient(135deg, #fff 0%, #b0b0ff 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                  {blog.title}
                </motion.h4>
                <p style={{ margin: '0 0 16px 0', color: '#888', fontSize: '0.9rem', lineHeight: '1.5' }}>
                  by <span style={{ color: '#e98847', fontWeight: '600' }}>{blog.author}</span>
                </p>
                <motion.button
                  whileHover={{ backgroundColor: 'rgba(233, 136, 71, 0.3)', borderColor: '#e98847' }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    background: 'transparent',
                    border: '2px solid rgba(233, 136, 71, 0.5)',
                    color: '#e98847',
                    padding: '10px 18px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.95rem',
                    fontWeight: '700',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 0 10px rgba(233, 136, 71, 0.1)',
                  }}
                >
                  Read More
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 🔍 Search & Filter Section - Enhanced */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: '80px 20px',
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            fontSize: '2.8rem',
            fontWeight: '800',
            marginBottom: '50px',
            background: 'linear-gradient(135deg, #e98847 0%, #c294ca 50%, #ff0095 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textAlign: 'center',
            letterSpacing: '1px',
          }}>
          🔍 Search Fitness Blogs
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            display: 'flex',
            gap: '15px',
            marginBottom: '40px',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}>
          <div style={{ flex: 1, minWidth: '280px', position: 'relative' }}>
            <div style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
            }}>
              <Search style={{
                position: 'absolute',
                left: '18px',
                color: '#e98847',
                pointerEvents: 'none',
                size: 24,
              }} />
              <input
                type="text"
                placeholder="Search fitness blogs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '16px 18px 16px 50px',
                  borderRadius: '14px',
                  border: '2px solid rgba(233, 136, 71, 0.3)',
                  background: 'rgba(255, 255, 255, 0.06)',
                  color: '#fff',
                  fontSize: '1.05rem',
                  backdropFilter: 'blur(15px)',
                  outline: 'none',
                  transition: 'all 0.4s ease',
                  boxShadow: '0 0 20px rgba(0, 0, 0, 0.2)',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#e98847';
                  e.target.style.boxShadow = '0 0 30px rgba(233, 136, 71, 0.3)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(233, 136, 71, 0.3)';
                  e.target.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.2)';
                }}
              />
            </div>
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ 
            color: '#b0b0ff', 
            marginBottom: '30px', 
            fontSize: '1.15rem',
            textAlign: 'center',
            fontWeight: '600',
          }}>
          Found <motion.span 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6 }}
              style={{ color: '#e98847', fontWeight: '800' }}>
              {filteredBlogs.length}
            </motion.span> amazing blogs
        </motion.p>
      </motion.div>

      {/* 📧 Newsletter Section - Enhanced with Gradient */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: '100px 20px',
          background: 'linear-gradient(135deg, rgba(8, 8, 8, 0.4) 0%, rgba(5, 4, 5, 0.2) 100%)',
          borderTop: '2px solid rgba(233, 136, 71, 0.3)',
          borderBottom: '2px solid rgba(233, 136, 71, 0.3)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background glow effects */}
        <motion.div
          animate={{ y: [-50, 50, -50] }}
          transition={{ duration: 6, repeat: Infinity }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '-150px',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(233, 136, 71, 0.2), transparent)',
            borderRadius: '50%',
            filter: 'blur(80px)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />

        <motion.div
          animate={{ y: [50, -50, 50] }}
          transition={{ duration: 7, delay: 1, repeat: Infinity }}
          style={{
            position: 'absolute',
            bottom: '-150px',
            right: '-150px',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(194, 148, 202, 0.15), transparent)',
            borderRadius: '50%',
            filter: 'blur(85px)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Mail style={{
              width: '70px',
              height: '70px',
              margin: '0 auto 25px',
              color: '#e98847',
              filter: 'drop-shadow(0 0 20px rgba(233, 136, 71, 0.4))',
            }} />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontSize: '2.8rem',
              fontWeight: '800',
              marginBottom: '18px',
              background: 'linear-gradient(135deg, #e98847 0%, #c294ca 50%, #ff0095 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
            Get Weekly Fitness Tips
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: '1.15rem',
              color: '#b0b0ff',
              marginBottom: '40px',
              lineHeight: '1.8',
            }}>
            Subscribe to our newsletter and receive exclusive fitness tips, nutrition guides, and motivation delivered to your inbox every week!
          </motion.p>

          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            onSubmit={handleNewsletterSignup} 
            style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <input
              type="email"
              placeholder="Enter your email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                flex: 1,
                minWidth: '250px',
                padding: '16px 20px',
                borderRadius: '12px',
                border: '2px solid rgba(233, 136, 71, 0.3)',
                background: 'rgba(255, 255, 255, 0.07)',
                color: '#fff',
                fontSize: '1rem',
                backdropFilter: 'blur(15px)',
                outline: 'none',
                transition: 'all 0.4s ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#e98847';
                e.target.style.boxShadow = '0 0 20px rgba(233, 136, 71, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(233, 136, 71, 0.3)';
                e.target.style.boxShadow = 'none';
              }}
            />
            <motion.button
              whileHover={{ scale: 1.08, boxShadow: '0 0 30px rgba(233, 136, 71, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              style={{
                padding: '16px 50px',
                borderRadius: '12px',
                border: 'none',
                background: 'linear-gradient(135deg, #fc1403 0%, #e98847 50%, #c294ca 100%)',
                color: '#fff',
                fontSize: '1.05rem',
                fontWeight: '800',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 5px 20px rgba(252, 20, 3, 0.3)',
                whiteSpace: 'nowrap',
              }}
            >
              Subscribe ✨
            </motion.button>
          </motion.form>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              fontSize: '0.95rem',
              color: '#666',
              margin: 0,
            }}>
            💌 100% spam-free. Unsubscribe anytime.
          </motion.p>
        </div>
      </motion.div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Blogs;
