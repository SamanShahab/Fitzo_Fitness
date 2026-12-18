// ✅ SAME LOGIC — ONLY UI STYLING IMPROVED

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Dumbbell, Apple, TrendingUp, Users, Settings, Flame, User, Activity, Heart, Target, Calendar, Award, Zap, Footprints, Clock, Bell, Menu, X, ChevronLeft, ChevronRight, Star, Trophy, BarChart3, MessageCircle, Search, Plus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import slider1 from '../assets/dashboard/slider1.jpg';
import slider2 from '../assets/dashboard/slider2.jpg';
import slider3 from '../assets/dashboard/slider3.jpg';

function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const sidebarItems = [
    { id: 'home', icon: Home, label: 'Dashboard', path: '/dashboard' },
    { id: 'workouts', icon: Dumbbell, label: 'Workouts', path: '/workouts' },
    { id: 'nutrition', icon: Apple, label: 'Nutrition', path: '/nutrition' },
    { id: 'progress', icon: TrendingUp, label: 'Progress', path: '/progress' },
    { id: 'community', icon: Users, label: 'Community', path: '/community' },
    { id: 'achievements', icon: Trophy, label: 'Achievements', path: '/achievements' },
    { id: 'settings', icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const handleNavigation = (item) => {
    setActiveTab(item.id);
    navigate(item.path);
    setSidebarOpen(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.25
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 18
      }
    }
  };

  const slides = [
    {
      id: 1,
      title: "Push Your Limits!",
      subtitle: "Today's Challenge: Complete 10,000 steps",
      progress: 85,
      image: slider1
    },
    {
      id: 2,
      title: "Crush Your Weekly Goal!",
      subtitle: "Burn 2,500 calories this week",
      progress: 72,
      image: slider2
    },
    {
      id: 3,
      title: "Transform Yourself!",
      subtitle: "Monthly Target: Lose 2kg weight",
      progress: 60,
      image: slider3
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0f172a] to-black flex text-white">
      {/* Sidebar */}
      <motion.div
        initial={{ x: -320 }}
        animate={{ x: sidebarOpen ? 0 : -320 }}
        transition={{ type: "spring", stiffness: 280, damping: 26 }}
        className="fixed left-0 top-0 h-full w-80 bg-black/80 backdrop-blur-2xl shadow-[0_0_40px_rgba(139,92,246,0.3)] z-50 border-r border-white/10"
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3">
                <div className="w-11 h-11 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.6)]">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold tracking-wide">FitZo</h2>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Fitness Tracker</p>
                </div>
              </motion.div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSidebarOpen(false)}
                className="p-2 hover:bg-white/10 rounded-xl transition"
              >
                <X className="w-5 h-5 text-gray-300" />
              </motion.button>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 p-4">
            <nav className="space-y-2">
              {sidebarItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <motion.button
                    key={item.id}
                    onClick={() => handleNavigation(item)}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ x: 6 }}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 text-white shadow-[0_0_25px_rgba(139,92,246,0.5)]'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium tracking-wide">{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="sidebarActive"
                        className="ml-auto w-2.5 h-2.5 bg-white rounded-full shadow"
                      />
                    )}
                  </motion.button>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-white/10">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 rounded-2xl p-4 text-white shadow-[0_0_30px_rgba(139,92,246,0.6)]"
            >
              <div className="flex items-center gap-3 mb-2">
                <Star className="w-5 h-5" />
                <span className="font-semibold tracking-wide">Premium</span>
              </div>
              <p className="text-sm opacity-90">Unlock all features</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Navbar */}
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-black/70 backdrop-blur-2xl border-b border-white/10 px-6 py-4 sticky top-0 z-40 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSidebarOpen(true)}
                className="p-2 bg-white/5 rounded-xl hover:bg-white/10 transition"
              >
                <Menu className="w-5 h-5 text-gray-300" />
              </motion.button>

              <div className="flex items-center gap-3">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  className="w-11 h-11 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.6)]"
                >
                  <User className="w-5 h-5 text-white" />
                </motion.div>
                <div>
                  <h1 className="text-lg font-bold tracking-wide">Good morning, Saman 👋</h1>
                  <p className="text-sm text-gray-400">{currentTime.toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} className="p-2 bg-white/5 rounded-xl hover:bg-white/10 transition">
                <Search className="w-5 h-5 text-gray-300" />
              </motion.button>

              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} className="p-2 bg-white/5 rounded-xl hover:bg-white/10 transition relative">
                <Bell className="w-5 h-5 text-gray-300" />
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-lg"
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 rounded-xl text-white shadow-[0_0_20px_rgba(139,92,246,0.6)]"
              >
                <Plus className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.nav>

        {/* Main Dashboard Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Hero Slider */}
            <motion.div
              variants={cardVariants}
              className="relative bg-black/60 backdrop-blur-2xl shadow-[0_0_40px_rgba(59,130,246,0.2)] border border-white/10 overflow-hidden rounded-3xl"
              style={{ minHeight: 320 }}
            >
              <div className="relative h-80">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 120 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -120 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 w-full h-full flex items-center justify-between"
                  >
                    <img
                      src={slides[currentSlide].image}
                      alt="Fitness"
                      className="object-cover w-2/3 h-full rounded-r-3xl shadow-2xl"
                      style={{ filter: 'brightness(0.9) saturate(1.3)' }}
                    />
                    <div className="flex-1 flex flex-col justify-center items-start p-12 gap-4">
                      <h2 className="text-4xl font-extrabold tracking-tight drop-shadow-lg">
                        {slides[currentSlide].title}
                      </h2>
                      <p className="text-xl text-cyan-200 font-medium">
                        {slides[currentSlide].subtitle}
                      </p>
                      <div className="w-64 mt-2">
                        <div className="flex justify-between text-sm mb-2 text-gray-300">
                          <span>Progress</span>
                          <span>{slides[currentSlide].progress}%</span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${slides[currentSlide].progress}%` }}
                            transition={{ duration: 1.6, ease: "easeOut" }}
                            className="bg-gradient-to-r from-cyan-400 to-blue-500 h-3 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Controls */}
              <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex items-center gap-4">
                <motion.button whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }} onClick={prevSlide}
                  className="p-2 bg-black/60 backdrop-blur-xl rounded-full text-white hover:bg-black/80 border border-white/10 shadow-lg">
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>

                <div className="flex gap-2">
                  {slides.map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        index === currentSlide ? 'bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]' : 'bg-white/40'
                      }`}
                      whileHover={{ scale: 1.3 }}
                    />
                  ))}
                </div>

                <motion.button whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }} onClick={nextSlide}
                  className="p-2 bg-black/60 backdrop-blur-xl rounded-full text-white hover:bg-black/80 border border-white/10 shadow-lg">
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Footprints, title: "Steps Today", value: "8,542", change: "+12%", color: "blue" },
                { icon: Flame, title: "Calories Burned", value: "1,247", change: "+8%", color: "orange" },
                { icon: Activity, title: "Active Minutes", value: "42", change: "+15%", color: "green" },
                { icon: Heart, title: "Heart Rate", value: "72 BPM", change: "Normal", color: "red" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="relative bg-black/60 backdrop-blur-2xl rounded-2xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-40" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <motion.div
                        whileHover={{ scale: 1.15, rotate: 6 }}
                        className={`w-12 h-12 bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.6)]`}
                      >
                        <stat.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <span className={`text-sm font-medium text-${stat.color}-400`}>{stat.change}</span>
                    </div>
                    <div className="text-3xl font-extrabold tracking-tight mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-400 uppercase tracking-wide">{stat.title}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Activity Rings & Workout Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Activity Rings */}
              <motion.div
                variants={cardVariants}
                className="bg-black/60 backdrop-blur-2xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-white/10 rounded-3xl"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold tracking-wide">Today's Activity</h3>
                  <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} className="text-cyan-400 text-sm font-medium hover:text-cyan-300">
                    View Details
                  </motion.button>
                </div>

                <div className="flex items-center justify-center gap-10">
                  {/* Steps Ring */}
                  <div className="relative">
                    <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" stroke="#1f2933" strokeWidth="8" fill="none" />
                      <motion.circle
                        cx="50" cy="50" r="45" stroke="url(#stepsGradient)" strokeWidth="8" fill="none" strokeLinecap="round"
                        initial={{ pathLength: 0 }} animate={{ pathLength: 0.85 }}
                        transition={{ duration: 2, delay: 0.3, ease: "easeOut" }}
                      />
                      <defs>
                        <linearGradient id="stepsGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3B82F6" /><stop offset="100%" stopColor="#06B6D4" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8, type: "spring" }} className="text-center">
                        <div className="text-lg font-bold">8.5K</div>
                        <div className="text-xs text-gray-400">steps</div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Calories Ring */}
                  <div className="relative">
                    <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" stroke="#1f2933" strokeWidth="8" fill="none" />
                      <motion.circle
                        cx="50" cy="50" r="45" stroke="url(#caloriesGradient)" strokeWidth="8" fill="none" strokeLinecap="round"
                        initial={{ pathLength: 0 }} animate={{ pathLength: 0.72 }}
                        transition={{ duration: 2, delay: 0.4, ease: "easeOut" }}
                      />
                      <defs>
                        <linearGradient id="caloriesGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#F59E0B" /><stop offset="100%" stopColor="#EF4444" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.9, type: "spring" }} className="text-center">
                        <div className="text-lg font-bold">1.2K</div>
                        <div className="text-xs text-gray-400">cal</div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Active Minutes Ring */}
                  <div className="relative">
                    <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" stroke="#1f2933" strokeWidth="8" fill="none" />
                      <motion.circle
                        cx="50" cy="50" r="45" stroke="url(#activeGradient)" strokeWidth="8" fill="none" strokeLinecap="round"
                        initial={{ pathLength: 0 }} animate={{ pathLength: 0.65 }}
                        transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
                      />
                      <defs>
                        <linearGradient id="activeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#10B981" /><stop offset="100%" stopColor="#059669" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.0, type: "spring" }} className="text-center">
                        <div className="text-lg font-bold">42</div>
                        <div className="text-xs text-gray-400">min</div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Today's Workout */}
              <motion.div
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 rounded-3xl p-8 text-white overflow-hidden shadow-[0_0_40px_rgba(139,92,246,0.7)]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_60%)]"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-extrabold tracking-tight mb-1">Today's Workout</h3>
                      <p className="text-cyan-100">Upper Body Strength</p>
                    </div>
                    <motion.div whileHover={{ scale: 1.15 }} className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center shadow-lg">
                      <Dumbbell className="w-7 h-7" />
                    </motion.div>
                  </div>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>75%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }} animate={{ width: '75%' }}
                          transition={{ duration: 1.6, delay: 0.6, ease: "easeOut" }}
                          className="bg-white h-3 rounded-full shadow"
                        />
                      </div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full bg-white text-blue-700 font-bold py-3 px-6 rounded-2xl hover:bg-blue-50 transition shadow-lg"
                  >
                    Continue Workout
                  </motion.button>
                </div>
              </motion.div>
            </div>

            {/* Weekly Progress & Achievements */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weekly Progress */}
              <motion.div
                variants={cardVariants}
                className="bg-black/60 backdrop-blur-2xl rounded-3xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-white/10"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold tracking-wide">Weekly Progress</h3>
                  <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} className="text-cyan-400 text-sm font-medium hover:text-cyan-300">
                    View All
                  </motion.button>
                </div>

                <div className="space-y-4">
                  {[
                    { day: 'Mon', steps: 8240, calories: 1247, active: 45 },
                    { day: 'Tue', steps: 9650, calories: 1456, active: 52 },
                    { day: 'Wed', steps: 7890, calories: 1189, active: 38 },
                    { day: 'Thu', steps: 10200, calories: 1534, active: 61 },
                    { day: 'Fri', steps: 8542, calories: 1287, active: 42 },
                    { day: 'Sat', steps: 12300, calories: 1856, active: 78 },
                    { day: 'Sun', steps: 6780, calories: 1021, active: 28 }
                  ].map((day, index) => (
                    <motion.div
                      key={day.day}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.08 }}
                      className="flex items-center justify-between py-2"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${
                          index === 6 ? 'bg-blue-500 text-white shadow' : 'bg-white/10 text-gray-300'
                        }`}>
                          {day.day}
                        </div>
                        <div>
                          <div className="text-sm font-medium">{day.steps.toLocaleString()} steps</div>
                          <div className="text-xs text-gray-400">{day.calories} cal • {day.active} min active</div>
                        </div>
                      </div>
                      <motion.div
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ delay: 1.1 + index * 0.08, type: "spring" }}
                        className="w-2.5 h-2.5 bg-blue-500 rounded-full shadow"
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Achievements */}
              <motion.div
                variants={cardVariants}
                className="bg-black/60 backdrop-blur-2xl rounded-3xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-white/10"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold tracking-wide">Achievements</h3>
                  <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} className="text-cyan-400 text-sm font-medium hover:text-cyan-300">
                    View All
                  </motion.button>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  {[
                    { icon: Footprints, title: "10K Steps", subtitle: "5 days streak", color: "blue", unlocked: true },
                    { icon: Flame, title: "Calorie King", subtitle: "2000+ cal burned", color: "orange", unlocked: true },
                    { icon: Target, title: "Goal Crusher", subtitle: "7 workouts", color: "green", unlocked: false },
                    { icon: Trophy, title: "Champion", subtitle: "30 day streak", color: "purple", unlocked: true }
                  ].map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.0 + index * 0.1, type: "spring" }}
                      whileHover={{ scale: 1.08 }}
                      className={`relative text-center p-4 rounded-2xl border-2 transition ${
                        achievement.unlocked
                          ? `border-${achievement.color}-500/40 bg-${achievement.color}-500/10 shadow-[0_0_20px_rgba(59,130,246,0.3)]`
                          : 'border-white/10 bg-white/5'
                      }`}
                    >
                      <motion.div
                        animate={achievement.unlocked ? { rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] } : {}}
                        transition={{ duration: 3, repeat: Infinity }}
                        className={`w-14 h-14 mx-auto mb-3 rounded-full flex items-center justify-center ${
                          achievement.unlocked
                            ? `bg-gradient-to-r from-${achievement.color}-500 to-${achievement.color}-600 text-white shadow-lg`
                            : 'bg-white/10 text-gray-500'
                        }`}
                      >
                        <achievement.icon className="w-7 h-7" />
                      </motion.div>
                      <div className={`text-sm font-bold ${achievement.unlocked ? 'text-white' : 'text-gray-400'}`}>
                        {achievement.title}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">{achievement.subtitle}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="bg-black/70 backdrop-blur-2xl border-t border-white/10 px-6 py-4 mt-auto shadow-lg"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-6">
              <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition">
                <BarChart3 className="w-4 h-4" />
                <span>Dashboard Analytics</span>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition">
                <MessageCircle className="w-4 h-4" />
                <span>Support</span>
              </motion.div>
            </div>

            <div className="flex items-center gap-5">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="text-sm text-gray-400 hover:text-cyan-400 transition">
                Privacy Policy
              </motion.button>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="text-sm text-gray-400 hover:text-cyan-400 transition">
                Terms of Service
              </motion.button>
              <div className="text-sm text-gray-500">
                © 2024 FitZo. All rights reserved.
              </div>
            </div>
          </div>
        </motion.footer>
      </div>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default Dashboard;
