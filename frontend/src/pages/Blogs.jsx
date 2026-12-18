import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiHome, FiActivity, FiTarget, FiAward, FiStar, FiClock, FiEye, FiTrendingUp, FiSearch, FiMail } from 'react-icons/fi';
import { GiMuscleUp, GiYinYang } from 'react-icons/gi';
import { IoNutritionOutline, IoScaleOutline } from 'react-icons/io5';
import { MdOutlinePsychology } from 'react-icons/md';
import { HiNewspaper } from 'react-icons/hi';
import { toast } from 'react-toastify';
import FitnessChatbot from '../Components/FitnessChatbot';
import bgImage from '../assets/bg.jfif';
import centerImage from '../assets/blog section img.png';
import imgg1 from '../assets/imgg1.png';
import imgg22 from '../assets/imgg22.png';
import img3 from '../assets/img3.png';

export default function Blogs() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [centerImageIndex, setCenterImageIndex] = useState(0);
  const [email, setEmail] = useState('');
  const resultsRef = useRef(null);
  const navigate = useNavigate();

  const centerImages = [imgg1, imgg22, img3];

  const blogs = [
    { id: 1, title: 'Top 10 Home Workouts for Beginners', category: 'workout', image: 'https://plus.unsplash.com/premium_photo-1661962342128-505f8032ea45?w=500&auto=format&fit=crop&q=60', description: 'Learn the best home exercises that require no equipment. Perfect for starting your fitness journey.', author: 'John Fitness', date: '2024-01-15', views: 5200, featured: true },
    { id: 2, title: 'Complete Guide to Balanced Nutrition', category: 'nutrition', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=60', description: 'Master the basics of nutrition and learn how to eat for your fitness goals.', author: 'Sarah Nutrition', date: '2024-01-10', views: 4800, featured: true },
    { id: 3, title: 'Fast Weight Loss Tips & Diet', category: 'weight-loss', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&auto=format&fit=crop&q=60', description: 'Proven strategies to lose weight without losing your health.', author: 'Mike Trainer', date: '2024-01-08', views: 4800, featured: true },
    { id: 4, title: 'Mental Health & Fitness Connection', category: 'mental-health', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&auto=format&fit=crop&q=60', description: 'Discover how exercise improves your mental wellbeing.', author: 'Emma Wellness', date: '2024-01-05', views: 3900, featured: false },
    { id: 5, title: '30-Day Fitness Challenge', category: 'challenges', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&auto=format&fit=crop&q=60', description: 'Join our exclusive 30-day challenge and transform your body.', author: 'Challenge Team', date: '2024-01-01', views: 7200, featured: false },
    { id: 6, title: 'Transformation Story: Zero to Hero', category: 'success-stories', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&auto=format&fit=crop&q=60', description: 'Inspiring journey of someone who changed their life through fitness.', author: 'Success Stories', date: '2023-12-28', views: 8100, featured: false },
    { id: 7, title: 'Best Workout Routine for Weight Loss', category: 'workout', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500&auto=format&fit=crop&q=60', description: 'Effective workout plan specifically designed for weight loss.', author: 'John Fitness', date: '2023-12-25', views: 5900, featured: false },
    { id: 8, title: 'Protein Rich Foods You Must Try', category: 'nutrition', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&auto=format&fit=crop&q=60', description: 'Top protein-rich foods to boost your muscle growth.', author: 'Sarah Nutrition', date: '2023-12-22', views: 4500, featured: false },
    { id: 9, title: 'Yoga for Flexibility and Strength', category: 'workout', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&auto=format&fit=crop&q=60', description: 'Discover the benefits of yoga for overall fitness and wellness.', author: 'Yoga Master', date: '2023-12-20', views: 4200, featured: false }
  ];

  const categories = [
    { id: 'all', label: 'All', icon: <FiHome size={18} /> },
    { id: 'workout', label: 'Workout', icon: <GiMuscleUp size={18} /> },
    { id: 'nutrition', label: 'Nutrition', icon: <IoNutritionOutline size={18} /> },
    { id: 'weight-loss', label: 'Weight Loss', icon: <IoScaleOutline size={18} /> },
    { id: 'mental-health', label: 'Mental Health', icon: <MdOutlinePsychology size={18} /> },
    { id: 'challenges', label: 'Challenges', icon: <FiTarget size={18} /> },
    { id: 'success-stories', label: 'Success Stories', icon: <FiAward size={18} /> }
  ];

  const filteredBlogs = blogs.filter(blog => {
    const matchesCategory = activeCategory === 'all' || blog.category === activeCategory;
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) || blog.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredBlogs = blogs.filter(blog => blog.featured);
  const popularBlogs = [...blogs].sort((a, b) => b.views - a.views).slice(0, 4);

  useEffect(() => {
    if (searchTerm && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [searchTerm]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % featuredBlogs.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredBlogs.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCenterImageIndex((prev) => (prev + 1) % centerImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [centerImages.length]);

  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    toast.success(`🎉 Thank you for subscribing! Check ${email} for confirmation.`, {
      position: 'top-right',
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true
    });
    setEmail('');
  };

  return (
    <div style={{ background: '#000', minHeight: '100vh', color: '#fff' }}>
      <style>{`
        @keyframes glassCrack{0%{clip-path:polygon(0 0,100% 0,100% 100%,0 100%);opacity:1}10%{clip-path:polygon(5% 0,100% 0,95% 100%,0 95%)}20%{clip-path:polygon(0 5%,98% 0,100% 98%,2% 100%)}100%{clip-path:polygon(0 0,100% 0,100% 100%,0 100%);opacity:1}}
        @keyframes smokeFloat{0%{transform:translateY(0) scale(1);opacity:0}20%{opacity:0.8}100%{transform:translateY(-300px) scale(2);opacity:0}}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
        @keyframes scaleIn{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}
        @keyframes slideIn{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:translateX(0)}}
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
        @keyframes zoomPan{0%{transform:scale(1) translate(0, 0)}50%{transform:scale(1.1) translate(-20px, -10px)}100%{transform:scale(1) translate(0, 0)}}
        .blog-card{transition:all 0.3s cubic-bezier(0.4,0,0.2,1)}
        .blog-card:hover{transform:translateY(-10px);box-shadow:0 20px 40px rgba(59,130,246,0.3)}
      `}</style>

      {/* Hero Section */}
      <section style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', padding: '0 4rem' }}>
        {/* Background Image with Blur */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img src={bgImage} alt="Gym Background" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(8px) brightness(0.4)', animation: 'zoomPan 20s ease-in-out infinite' }} />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.6) 100%)', zIndex: 0 }} />

        {/* Center Image - Muscular Man */}
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 1, width: centerImageIndex === 1 ? '1100px' : '800px', height: centerImageIndex === 1 ? '1300px' : '1000px', transition: 'width 1.5s ease-in-out, height 1.5s ease-in-out' }}>
          {centerImages.map((img, i) => (
            <img key={i} src={img} alt={`Fitness Model ${i + 1}`} style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))', opacity: i === centerImageIndex ? 1 : 0, transition: 'opacity 1.5s ease-in-out' }} />
          ))}
        </div>

        {/* Content Container */}
        <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          {/* Left Side - Main Heading & Buttons */}
          <div style={{ maxWidth: '500px', animation: 'fadeInUp 0.8s ease-out' }}>
            <h1 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: '900', lineHeight: '1.1', color: '#ffffff', marginBottom: '2rem', letterSpacing: '-2px' }}>
              Flowing Energy to Be in Health
            </h1>
            
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
              <button onClick={() => navigate('/login')} style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: 'white', border: 'none', padding: '18px 40px', fontSize: '1.1rem', fontWeight: '700', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.3s', display: 'flex', alignItems: 'center', gap: '10px' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(239,68,68,0.5)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                Get Started →
              </button>
              <button onClick={() => navigate('/login')} style={{ background: 'transparent', color: 'white', border: '2px solid rgba(255,255,255,0.3)', padding: '18px 40px', fontSize: '1.1rem', fontWeight: '700', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.3s', display: 'flex', alignItems: 'center', gap: '10px' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'white'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}>
                ▶ Watch Our Video
              </button>
            </div>

            {/* Category Links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { label: 'Home Workouts', icon: <FiHome size={20} /> },
                { label: 'Strength & Cardio', icon: <GiMuscleUp size={20} /> },
                { label: 'Yoga & Mindfulness', icon: <GiYinYang size={20} /> }
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239,68,68,0.2)'; e.currentTarget.style.transform = 'translateX(10px)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'translateX(0)'; }}>
                  <span style={{ color: '#ef4444' }}>{item.icon}</span>
                  <span style={{ color: 'white', fontSize: '1.1rem', fontWeight: '600', flex: 1 }}>{item.label}</span>
                  <span style={{ color: '#ef4444', fontSize: '1.2rem' }}>→</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Description & Stats Card */}
          <div style={{ maxWidth: '450px', animation: 'fadeInUp 0.8s ease-out 0.2s both' }}>
            {/* Description */}
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: '16px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
              Transform your body and mind with our comprehensive fitness programs. Experience the perfect blend of strength training, cardio workouts, and mindfulness practices designed to help you achieve your health goals.
            </p>

            {/* Statistics Card */}
            <div style={{ background: 'linear-gradient(135deg, rgba(239,68,68,0.2), rgba(220,38,38,0.1))', backdropFilter: 'blur(20px)', padding: '2rem', borderRadius: '20px', border: '1px solid rgba(239,68,68,0.3)', boxShadow: '0 20px 40px rgba(239,68,68,0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <h3 style={{ color: 'white', fontSize: '1.3rem', fontWeight: '700', margin: 0 }}>Today Statistics</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'linear-gradient(135deg, #ef4444, #dc2626)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>📊</div>
                </div>
              </div>

              {/* Mini Graph Line */}
              <div style={{ height: '60px', marginBottom: '1.5rem', position: 'relative', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', overflow: 'hidden' }}>
                <svg width="100%" height="100%" style={{ position: 'absolute' }}>
                  <polyline points="0,50 50,30 100,40 150,20 200,35 250,15 300,25 350,10" fill="none" stroke="#ef4444" strokeWidth="3" />
                </svg>
              </div>

              {/* Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                {[
                  { label: 'Calories', value: '850', icon: '🔥' },
                  { label: 'Exercise', value: '12', icon: '💪' },
                  { label: 'Minutes', value: '45', icon: '⏱️' }
                ].map((stat, i) => (
                  <div key={i} style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#ef4444', marginBottom: '0.3rem' }}>{stat.value}</div>
                    <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', fontWeight: '600' }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Members Indicator */}
              <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', marginLeft: '-10px' }}>
                    {[1, 2, 3].map((_, i) => (
                      <div key={i} style={{ width: '35px', height: '35px', borderRadius: '50%', background: `linear-gradient(135deg, ${['#ef4444', '#dc2626', '#b91c1c'][i]}, ${['#dc2626', '#b91c1c', '#991b1b'][i]})`, border: '2px solid rgba(0,0,0,0.5)', marginLeft: i > 0 ? '-10px' : '0' }} />
                    ))}
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', fontWeight: '600' }}>Active Members</span>
                </div>
                <div style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '1rem', fontWeight: '800', color: 'white' }}>2K+</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Slider - Featured Blogs */}
      <section style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#ffffff', marginBottom: '1rem' }}>Featured Articles</h2>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)' }}>Discover our most popular fitness and wellness content</p>
        </div>

        <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', height: '500px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
          {featuredBlogs.map((blog, idx) => (
            <div key={idx} style={{ position: 'absolute', inset: 0, opacity: idx === currentSlideIndex ? 1 : 0, transform: idx === currentSlideIndex ? 'scale(1)' : 'scale(1.05)', transition: 'opacity 1.5s ease-in-out, transform 1.5s ease-in-out' }}>
              <img src={blog.image} alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.5) 100%)' }} />
            </div>
          ))}
          
          <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '3rem' }}>
            <div style={{ maxWidth: '700px' }}>
              <div style={{ display: 'inline-block', background: 'linear-gradient(135deg, #ef4444, #dc2626)', padding: '0.5rem 1.5rem', borderRadius: '20px', marginBottom: '1rem', fontSize: '0.9rem', fontWeight: '700' }}>
                FEATURED ⭐
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', margin: '0 0 1rem 0', fontWeight: '900', color: '#ffffff', lineHeight: '1.2' }}>
                {featuredBlogs[currentSlideIndex]?.title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                {featuredBlogs[currentSlideIndex]?.description}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.8)' }}>
                  <span>👤</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: '600' }}>{featuredBlogs[currentSlideIndex]?.author}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.8)' }}>
                  <span>📅</span>
                  <span style={{ fontSize: '0.95rem' }}>{new Date(featuredBlogs[currentSlideIndex]?.date).toLocaleDateString()}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.8)' }}>
                  <span>👁️</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: '600' }}>{featuredBlogs[currentSlideIndex]?.views.toLocaleString()} views</span>
                </div>
              </div>
              <button onClick={() => navigate('/login')} style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', border: 'none', color: 'white', padding: '1rem 2.5rem', borderRadius: '12px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', transition: 'all 0.3s', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(239,68,68,0.5)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                Read Full Article →
              </button>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button onClick={() => setCurrentSlideIndex((prev) => (prev - 1 + featuredBlogs.length) % featuredBlogs.length)} style={{ position: 'absolute', left: '2rem', top: '50%', transform: 'translateY(-50%)', zIndex: 3, width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', fontSize: '1.5rem', cursor: 'pointer', transition: 'all 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239,68,68,0.8)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; }}>‹</button>
          
          <button onClick={() => setCurrentSlideIndex((prev) => (prev + 1) % featuredBlogs.length)} style={{ position: 'absolute', right: '2rem', top: '50%', transform: 'translateY(-50%)', zIndex: 3, width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', fontSize: '1.5rem', cursor: 'pointer', transition: 'all 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239,68,68,0.8)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; }}>›</button>

          {/* Slider Dots */}
          <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', zIndex: 3, display: 'flex', gap: '0.8rem' }}>
            {featuredBlogs.map((_, idx) => (
              <button key={idx} onClick={() => setCurrentSlideIndex(idx)} style={{ width: idx === currentSlideIndex ? '40px' : '12px', height: '12px', borderRadius: '8px', background: idx === currentSlideIndex ? '#ef4444' : 'rgba(255,255,255,0.4)', border: 'none', transition: 'all 0.3s', cursor: 'pointer', boxShadow: idx === currentSlideIndex ? '0 0 20px rgba(239,68,68,0.6)' : 'none' }} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <div style={{ padding: '60px 20px', maxWidth: '1400px', margin: '0 auto', animation: 'fadeInUp 0.6s ease-out' }}>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{ padding: '10px 25px', borderRadius: '25px', border: activeCategory === cat.id ? '2px solid #ef4444' : '2px solid rgba(255,255,255,0.2)', background: activeCategory === cat.id ? 'rgba(239,68,68,0.2)' : 'transparent', color: '#fff', fontSize: '1rem', cursor: 'pointer', fontWeight: '600', whiteSpace: 'nowrap', transition: 'all 0.3s', display: 'flex', alignItems: 'center', gap: '8px' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Blogs */}
      {activeCategory === 'all' && (
        <div style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto', animation: 'fadeInUp 0.6s ease-out' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '40px', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '1rem' }}><FiStar size={32} color="#ef4444" /> Featured Blogs</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {featuredBlogs.map((blog, idx) => (
              <div key={blog.id} className="blog-card" style={{ borderRadius: '15px', overflow: 'hidden', background: 'rgba(239,68,68,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(239,68,68,0.3)', cursor: 'pointer', animation: `scaleIn 0.6s cubic-bezier(0.34,1.56,0.64,1) ${idx * 0.1}s both` }}>
                <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                  <img src={blog.image} alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', top: '10px', right: '10px', background: '#ef4444', color: '#fff', padding: '5px 15px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '700' }}>FEATURED ⭐</div>
                </div>
                <div style={{ padding: '25px' }}>
                  <h3 style={{ margin: '0 0 12px 0', fontSize: '1.3rem', fontWeight: '700', color: '#fff' }}>{blog.title}</h3>
                  <p style={{ margin: '0 0 15px 0', color: '#b0b0ff', lineHeight: '1.6' }}>{blog.description}</p>
                  <button onClick={() => navigate('/login')} style={{ background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', border: 'none', color: '#fff', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', transition: 'transform 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}>Read More →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Latest Blogs */}
      <div ref={resultsRef} style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto', animation: 'fadeInUp 0.6s ease-out' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '40px', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '1rem' }}><HiNewspaper size={32} color="#ef4444" /> Latest Blogs</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
          {filteredBlogs.map((blog, idx) => (
            <div key={blog.id} className="blog-card" style={{ borderRadius: '15px', overflow: 'hidden', background: 'rgba(239,68,68,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(239,68,68,0.2)', cursor: 'pointer', animation: `fadeInUp 0.5s ease-out ${idx * 0.1}s both` }}>
              <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
                <img src={blog.image} alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '12px', fontSize: '0.9rem', color: '#b0b0ff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><FiClock size={16} color="#b0b0ff" /> {new Date(blog.date).toLocaleDateString()}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><FiEye size={16} color="#b0b0ff" /> {blog.views}</div>
                </div>
                <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', fontWeight: '700', color: '#fff', lineHeight: '1.4' }}>{blog.title}</h3>
                <p style={{ margin: '0 0 15px 0', color: '#888', fontSize: '0.95rem', lineHeight: '1.5' }}>{blog.description}</p>
                <button onClick={() => navigate('/login')} style={{ background: 'transparent', border: '2px solid #ef4444', color: '#ef4444', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '0.95rem', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.color = '#fff'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ef4444'; }}>Read More →</button>
              </div>
            </div>
          ))}
        </div>
        {filteredBlogs.length === 0 && <div style={{ textAlign: 'center', padding: '60px 20px', color: '#b0b0ff', fontSize: '1.2rem' }}>No blogs found matching your search!</div>}
      </div>

      {/* Popular Blogs */}
      <div style={{ padding: '60px 20px', background: 'rgba(0,0,0,0.4)', borderTop: '1px solid rgba(239,68,68,0.3)', animation: 'fadeInUp 0.6s ease-out' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '40px', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '1rem' }}><FiTrendingUp size={32} color="#ef4444" /> Most Popular</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            {popularBlogs.map((blog, idx) => (
              <div key={blog.id} style={{ padding: '20px', borderRadius: '12px', background: 'linear-gradient(135deg, rgba(239,68,68,0.1) 0%, rgba(220,38,38,0.1) 100%)', border: '1px solid rgba(239,68,68,0.3)', cursor: 'pointer', animation: `slideIn 0.5s ease-out ${idx * 0.1}s both`, transition: 'transform 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '1.1rem', color: '#fff' }}>#{idx + 1}</div>
                  <div><p style={{ margin: 0, color: '#b0b0ff', fontSize: '0.9rem', fontWeight: '600' }}>{blog.views.toLocaleString()} views</p></div>
                </div>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '1.1rem', fontWeight: '700', color: '#fff', lineHeight: '1.4' }}>{blog.title}</h4>
                <p style={{ margin: '0 0 15px 0', color: '#888', fontSize: '0.9rem' }}>by {blog.author}</p>
                <button onClick={() => navigate('/login')} style={{ background: 'transparent', border: '1px solid rgba(239,68,68,0.5)', color: '#ef4444', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: '600', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239,68,68,0.2)'; e.currentTarget.style.borderColor = '#ef4444'; }} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>View</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search */}
      <div style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto', animation: 'fadeInUp 0.6s ease-out' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '40px', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '1rem' }}><FiSearch size={32} color="#ef4444" /> Search Fitness Blogs</h2>
        <div style={{ position: 'relative', marginBottom: '40px' }}>
          <svg style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#ef4444', width: '20px', height: '20px', zIndex: 1, pointerEvents: 'none' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input type="text" placeholder="Search fitness blogs..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ width: '100%', padding: '15px 15px 15px 45px', borderRadius: '12px', border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(255,255,255,0.05)', color: '#fff', fontSize: '1rem', backdropFilter: 'blur(10px)', outline: 'none', transition: 'border-color 0.3s', boxSizing: 'border-box' }} onFocus={(e) => e.currentTarget.style.borderColor = '#ef4444'} onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)'} />
        </div>
        <p style={{ color: '#b0b0ff', fontSize: '1.1rem' }}>Found <strong style={{ color: '#ef4444' }}>{filteredBlogs.length}</strong> blogs</p>
      </div>

      {/* Newsletter */}
      <div style={{ padding: '80px 20px', background: 'linear-gradient(135deg, rgba(8,8,8,0.1) 0%, rgba(5,4,5,0.1) 100%)', borderTop: '2px solid rgba(239,68,68,0.3)', borderBottom: '2px solid rgba(239,68,68,0.3)', animation: 'fadeInUp 0.6s ease-out' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}><FiMail size={48} color="#ef4444" /></div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '15px', color: '#ffffff' }}>Get Weekly Fitness Tips</h2>
          <p style={{ fontSize: '1.1rem', color: '#b0b0ff', marginBottom: '30px', lineHeight: '1.6' }}>Subscribe to our newsletter and receive exclusive fitness tips, nutrition guides, and motivation delivered to your inbox every week!</p>
          <form onSubmit={handleNewsletterSignup} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <input type="email" placeholder="Enter your email..." value={email} onChange={(e) => setEmail(e.target.value)} required style={{ flex: 1, padding: '15px 20px', borderRadius: '12px', border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(255,255,255,0.05)', color: '#fff', fontSize: '1rem', backdropFilter: 'blur(10px)', outline: 'none' }} />
            <button type="submit" style={{ padding: '15px 40px', borderRadius: '12px', border: 'none', background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', color: '#fff', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', transition: 'transform 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>Subscribe</button>
          </form>
          <p style={{ fontSize: '0.9rem', color: '#666', margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}><FiMail size={16} /> 100% spam-free. Unsubscribe anytime.</p>
        </div>
      </div>
      <FitnessChatbot />
    </div>
  );
}
