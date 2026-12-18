import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight, ChevronLeft, Mail, Heart, Clock, User, Eye } from 'lucide-react';
import Footer from '../components/Footer';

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


      {/* 🎨 Blogs Heading with Smoke Effect */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          textAlign: 'center',
          padding: '60px 20px 40px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Animated Smoke Effect Background */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '500px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(233, 136, 71, 0.2), rgba(194, 148, 202, 0.2), transparent)',
            borderRadius: '50%',
            filter: 'blur(60px)',
            zIndex: 0,
          }}
        />

        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{
            fontSize: '4rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #fa1d00 0%, #3b382b 50%, #ff0095 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: '0 0 20px 0',
            position: 'relative',
            zIndex: 1,
            letterSpacing: '2px',
            textShadow: '0 0 30px rgba(233, 136, 71, 0.3)',
          }}
        >
          FITNESS BLOGS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{
            fontSize: '1.2rem',
            color: '#b0b0ff',
            marginBottom: '0px',
            position: 'relative',
            zIndex: 1,
            fontStyle: 'italic',
          }}
        >
          Discover expert fitness tips, nutrition guides, and success stories
        </motion.p>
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
