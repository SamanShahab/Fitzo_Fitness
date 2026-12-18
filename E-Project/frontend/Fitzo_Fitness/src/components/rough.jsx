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
      title: 'Fast Weight Loss Tips & Diet.',
      category: 'weight-loss',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGZpdG5lc3N8ZW58MHx8MHx8fDA%3D',
      description: 'Proven strategies to lose weight and also without losing your health.',
      author: 'Mike Trainer',
      date: '2024-01-08',
      views: 4800,
      featured: true,
      content: 'Science-backed weight loss strategies that actually work.'
    },
    {
      id: 4,
      title: 'Mental Health & Fitness Connection',
      category: 'mental-health',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop',
      description: 'Discover how exercise improves your mental wellbeing & releasing endorphins.',
      author: 'Emma Wellness',
      date: '2024-01-05',
      views: 3900,
      featured: false,
      content: 'The science behind how fitness impacts mental health positively.'
    },
    {
      id: 5,
      title: '30-Day Fitness Challenge for Beginners',
      category: 'challenges',
      image: 'https://media.istockphoto.com/id/2173938128/photo/athlete-man-exercise-with-dumbbell-for-leaning-on-sports-bench-in-the-gym-young-asian-male-in.webp?a=1&b=1&s=612x612&w=0&k=20&c=iSjcnsr6_eOfssgAzdOMeT99un_423VIEcNcVTlTeMY=',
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
      image: 'https://images.unsplash.com/photo-1521804906057-1df8fdb718b7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHdvcmtvdXR8ZW58MHx8MHx8fDA%3D',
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
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGlldCUyMGZvb2R8ZW58MHx8MHx8fDA%3D',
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
                 background: 'linear-gradient(135deg, #b0b0ff)',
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
     

      {/* 📸 Image Slider Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          padding: '40px 20px',
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        <div style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlideIndex}
              variants={sliderVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5 }}
              style={{
                position: 'relative',
                width: '100%',
                height: '400px',
                borderRadius: '20px',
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
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                padding: '40px 30px 30px',
                color: '#fff',
              }}>
                <h3 style={{ margin: '0 0 10px 0', fontSize: '1.8rem', fontWeight: '700' }}>
                  {featuredBlogs[currentSlideIndex]?.title}
                </h3>
                <p style={{ margin: 0, color: '#b0b0ff', fontSize: '1rem' }}>
                  {featuredBlogs[currentSlideIndex]?.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          <button
            onClick={prevSlide}
            style={{
              position: 'absolute',
              left: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(0, 0, 0, 0.5)',
              border: 'none',
              color: '#fff',
              padding: '12px 15px',
              borderRadius: '50%',
              cursor: 'pointer',
              zIndex: 10,
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(233, 136, 71, 0.7)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.5)'}
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextSlide}
            style={{
              position: 'absolute',
              right: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(0, 0, 0, 0.5)',
              border: 'none',
              color: '#fff',
              padding: '12px 15px',
              borderRadius: '50%',
              cursor: 'pointer',
              zIndex: 10,
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(233, 136, 71, 0.7)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.5)'}
          >
            <ChevronRight size={24} />
          </button>

          {/* Slider Indicators */}
          <div style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '8px',
            zIndex: 10,
          }}>
            {featuredBlogs.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                style={{
                  width: idx === currentSlideIndex ? '30px' : '10px',
                  height: '10px',
                  borderRadius: '5px',
                  border: 'none',
                  background: idx === currentSlideIndex ? '#e98847' : 'rgba(255, 255, 255, 0.5)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* 🏷️ Blog Categories (Horizontal Tabs) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: '40px 20px',
          background: 'rgba(0, 0, 0, 0.3)',
          borderY: '1px solid rgba(0, 191, 255, 0.1)',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            gap: '15px',
            overflowX: 'auto',
            paddingBottom: '10px',
            scrollBehavior: 'smooth',
          }}>
            {categories.map(cat => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: '10px 25px',
                  borderRadius: '25px',
                  border: activeCategory === cat.id ? '2px solid #e98847' : '2px solid rgba(255, 255, 255, 0.2)',
                  background: activeCategory === cat.id ? 'rgba(233, 136, 71, 0.2)' : 'transparent',
                  color: '#fff',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  fontWeight: '600',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.3s ease',
                }}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 🌟 Featured Blogs Section */}
      {activeCategory === 'all' && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          style={{
            padding: '60px 20px',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '40px',
            background: 'linear-gradient(135deg, #e98847 0%, #c294ca 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            ⭐ Featured Blogs
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {featuredBlogs.map((blog) => (
              <motion.div
                key={blog.id}
                whileHover={{ y: -10 }}
                style={{
                  borderRadius: '15px',
                  overflow: 'hidden',
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(233, 136, 71, 0.2)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                  <img src={blog.image} alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: '#e98847',
                    color: '#fff',
                    padding: '5px 15px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                  }}>
                    FEATURED ⭐
                  </div>
                </div>
                <div style={{ padding: '25px' }}>
                  <h3 style={{ margin: '0 0 12px 0', fontSize: '1.3rem', fontWeight: '700', color: '#fff' }}>
                    {blog.title}
                  </h3>
                  <p style={{ margin: '0 0 15px 0', color: '#b0b0ff', lineHeight: '1.6' }}>
                    {blog.description}
                  </p>
                  <motion.button
                    whileHover={{ x: 5 }}
                    style={{
                      background: 'linear-gradient(135deg, #e98847 0%, #c294ca 100%)',
                      border: 'none',
                      color: '#fff',
                      padding: '10px 20px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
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

      {/* 📰 Latest Blogs Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: '60px 20px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '700',
          marginBottom: '40px',
          background: 'linear-gradient(135deg, #e98847 0%, #00bfff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          📰 Latest Blogs
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
          {filteredBlogs.map((blog, idx) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              style={{
                borderRadius: '15px',
                overflow: 'hidden',
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 191, 255, 0.1)',
                cursor: 'pointer',
              }}
            >
              <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
                <img src={blog.image} alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '12px', fontSize: '0.9rem', color: '#b0b0ff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Clock size={16} />
                    {new Date(blog.date).toLocaleDateString()}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Eye size={16} />
                    {blog.views}
                  </div>
                </div>
                <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', fontWeight: '700', color: '#fff', lineHeight: '1.4' }}>
                  {blog.title}
                </h3>
                <p style={{ margin: '0 0 15px 0', color: '#888', fontSize: '0.95rem', lineHeight: '1.5' }}>
                  {blog.description}
                </p>
                <motion.button
                  whileHover={{ x: 5 }}
                  style={{
                    background: 'transparent',
                    border: '2px solid #00bfff',
                    color: '#00bfff',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '0.95rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#00bfff';
                    e.target.style.color = '#000';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.color = '#00bfff';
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#b0b0ff',
              fontSize: '1.2rem',
            }}
          >
            No blogs found matching your search. Try a different keyword!
          </motion.div>
        )}
      </motion.div>

      {/* 🔥 Popular Blogs Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: '60px 20px',
          background: 'rgba(0, 0, 0, 0.4)',
          borderTop: '1px solid rgba(233, 136, 71, 0.2)',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '40px',
            background: 'linear-gradient(135deg, #c294ca 0%, #00bfff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            🔥 Most Popular
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            {popularBlogs.map((blog, idx) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ x: 5 }}
                style={{
                  padding: '20px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgba(233, 136, 71, 0.1) 0%, rgba(194, 148, 202, 0.1) 100%)',
                  border: '1px solid rgba(233, 136, 71, 0.2)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #e98847 0%, #c294ca 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '1.1rem',
                    color: '#fff',
                  }}>
                    #{idx + 1}
                  </div>
                  <div>
                    <p style={{ margin: 0, color: '#b0b0ff', fontSize: '0.9rem', fontWeight: '600' }}>
                      {blog.views.toLocaleString()} views
                    </p>
                  </div>
                </div>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '1.1rem', fontWeight: '700', color: '#fff', lineHeight: '1.4' }}>
                  {blog.title}
                </h4>
                <p style={{ margin: '0 0 15px 0', color: '#888', fontSize: '0.9rem', lineHeight: '1.4' }}>
                  by {blog.author}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(233, 136, 71, 0.5)',
                    color: '#e98847',
                    padding: '8px 15px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(233, 136, 71, 0.2)';
                    e.target.style.borderColor = '#e98847';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                  }}
                >
                  View
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 🔍 Search & Filter Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: '60px 20px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '700',
          marginBottom: '40px',
          background: 'linear-gradient(135deg, #e98847 0%, #c294ca 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          🔍 Search Fitness Blogs
        </h2>

        <div style={{
          display: 'flex',
          gap: '15px',
          marginBottom: '40px',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
        }}>
          <div style={{ flex: 1, minWidth: '250px' }}>
            <div style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
            }}>
              <Search style={{
                position: 'absolute',
                left: '15px',
                color: '#b0b0ff',
                pointerEvents: 'none',
              }} />
              <input
                type="text"
                placeholder="Search fitness blogs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '15px 15px 15px 45px',
                  borderRadius: '12px',
                  border: '1px solid rgba(0, 191, 255, 0.3)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  color: '#fff',
                  fontSize: '1rem',
                  backdropFilter: 'blur(10px)',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                }}
                onFocus={(e) => e.target.style.borderColor = '#e98847'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(0, 191, 255, 0.3)'}
              />
            </div>
          </div>
        </div>

        <p style={{ color: '#b0b0ff', marginBottom: '30px', fontSize: '1.1rem' }}>
          Found <strong style={{ color: '#e98847' }}>{filteredBlogs.length}</strong> blogs
        </p>
      </motion.div>

      {/* 📧 Newsletter Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: '80px 20px',
          background: 'linear-gradient(135deg, rgba(8, 8, 8, 0.1) 0%, rgba(5, 4, 5, 0.1) 100%)',
          borderTop: '2px solid rgba(233, 136, 71, 0.3)',
          borderBottom: '2px solid rgba(233, 136, 71, 0.3)',
        }}
      >
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <Mail style={{
            width: '60px',
            height: '60px',
            margin: '0 auto 20px',
            color: '#e98847',
          }} />

          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '15px',
            background: 'linear-gradient(135deg, #f00e0e 0%, #00bfff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Get Weekly Fitness Tips
          </h2>

          <p style={{
            fontSize: '1.1rem',
            color: '#b0b0ff',
            marginBottom: '30px',
            lineHeight: '1.6',
          }}>
            Subscribe to our newsletter and receive exclusive fitness tips, nutrition guides, and motivation delivered to your inbox every week!
          </p>

          <form onSubmit={handleNewsletterSignup} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <input
              type="email"
              placeholder="Enter your email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                flex: 1,
                padding: '15px 20px',
                borderRadius: '12px',
                border: '1px solid rgba(0, 191, 255, 0.3)',
                background: 'rgba(255, 255, 255, 0.05)',
                color: '#fff',
                fontSize: '1rem',
                backdropFilter: 'blur(10px)',
                outline: 'none',
              }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              style={{
                padding: '15px 40px',
                borderRadius: '12px',
                height: '90%',
                border: 'none',
                background: 'linear-gradient(135deg, #fc1403 0%, #c294ca 100%)',
                color: '#fff',
                fontSize: '1rem',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              Subscribe
            </motion.button>
          </form>

          <p style={{
            fontSize: '0.9rem',
            color: '#666',
            margin: 0,
          }}>
            💌 100% spam-free. Unsubscribe anytime.
          </p>
        </div>
      </motion.div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Blogs;
