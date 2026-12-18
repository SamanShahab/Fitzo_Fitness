import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import axios from 'axios';
import AuthModal from './AuthModal';

const API_BASE_URL = 'http://localhost:5000/api';

const SharedNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNavbarScrolled, setIsNavbarScrolled] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authType, setAuthType] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [todaysWorkout, setTodaysWorkout] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem('currentUser');
      }
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsNavbarScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch Today's Workout for Notifications
  useEffect(() => {
    const fetchTodaysWorkout = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) return;

      try {
        const response = await axios.get(`${API_BASE_URL}/schedule`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data.success) {
          const today = new Date();
          const year = today.getFullYear();
          const month = String(today.getMonth() + 1).padStart(2, '0');
          const day = String(today.getDate()).padStart(2, '0');
          const todayStr = `${year}-${month}-${day}`;

          // Find today's workout that is not completed
          const schedule = response.data.data.find(s => s.date === todayStr && !s.completed);
          setTodaysWorkout(schedule || null);
        }
      } catch (error) {
        console.error("Error fetching schedule for notifications", error);
      }
    };

    if (currentUser) {
      fetchTodaysWorkout();
    }
  }, [currentUser]);

  // 5 Minute Workout Reminder Logic
  useEffect(() => {
    let reminderTimer;
    if (todaysWorkout) {
      reminderTimer = setTimeout(() => {
        const newNotification = {
          id: Date.now(),
          message: `Reminder: You have a scheduled workout "${todaysWorkout.workoutName}" pending. Let's get started! 💪`,
          time: 'Just now',
          read: false
        };
        setNotifications(prev => [newNotification, ...prev]);
      }, 5 * 60 * 1000); // 5 minutes
    }
    return () => clearTimeout(reminderTimer);
  }, [todaysWorkout]);

  // Add extra notifications (Welcome, Hydration, Tips)
  useEffect(() => {
    if (currentUser) {
      setNotifications(prev => {
        // Prevent duplicates if already added
        if (prev.some(n => n.id === 'static-1')) return prev;

        // Load admin notifications from localStorage
        const adminNotifs = JSON.parse(localStorage.getItem('userNotifications') || '[]');

        const extraNotifications = [
          {
            id: 'static-1',
            message: `Welcome back, ${currentUser.name}! Ready to crush your goals? 🚀`,
            time: 'Just now',
            read: false
          },
          {
            id: 'static-2',
            message: "💧 Hydration Check: Don't forget to drink water today!",
            time: '2 hours ago',
            read: true
          },
          {
            id: 'static-3',
            message: "💡 Tip: Consistency is key. Keep showing up!",
            time: '1 day ago',
            read: true
          }
        ];
        
        return [...adminNotifs, ...prev, ...extraNotifications];
      });
    }
  }, [currentUser]);

  const navLinks = [
    { id: 'home', label: 'Home', colorClass: 'hover:text-red-400', underlineClass: '' },
    { id: 'about', label: 'About', colorClass: 'hover:text-blue-400', underlineClass: 'blue' },
    { id: 'trainers', label: 'Trainers', colorClass: 'hover:text-yellow-400', underlineClass: 'yellow' },
    { id: 'contact', label: 'Contact', colorClass: 'hover:text-blue-400', underlineClass: 'blue' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  const markNotificationAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setShowNotifications(false);
  };

  const handleAuthSuccess = (user, tokens) => {
    if (tokens?.accessToken) {
      localStorage.setItem('accessToken', tokens.accessToken);
    }
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    }
    setCurrentUser(user || null);
    setShowAuthModal(false);
    if (user?.role === 'admin') {
      navigate('/admin');
      return;
    }
    if (authType === 'register') {
      navigate('/fitness-profile', { state: { fromRegistration: true } });
    } else {
      navigate('/dashboard');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    navigate('/');
  };

  return (
    <>
      <style>{`
        :root {
          --primary-black: #0a0a0a;
          --secondary-black: #1a1a1a;
          --accent-red: #ff4757;
          --accent-blue: #2ed8fa;
          --accent-yellow: #ffd700;
          --accent-green: #2ecc71;
        }

        .navbar {
          background-color: rgba(10, 10, 10, 0.3) !important;
          backdrop-filter: blur(5px);
          transition: all 0.3s ease;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .navbar.scrolled {
          background-color: rgba(10, 10, 10, 0.7) !important;
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.15);
        }

        .nav-link-item {
          position: relative;
          padding: 5px 0;
        }

        .nav-link-item::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent-red);
          transition: width 0.3s ease;
        }

        .nav-link-item:hover::after {
          width: 100%;
        }

        .nav-link-item.blue:hover::after {
          background: var(--accent-blue);
        }

        .nav-link-item.yellow:hover::after {
          background: var(--accent-yellow);
        }

        .nav-link-item.purple:hover::after {
          background: var(--accent-purple);
        }

        .logo, .nav-links a, .menu-toggle, .get-started-btn {
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 70px;
            right: -100%;
            flex-direction: column;
            background-color: rgba(10, 10, 10, 0.95);
            backdrop-filter: blur(10px);
            width: 100%;
            text-align: center;
            transition: 0.3s;
            box-shadow: 0 10px 27px rgba(0, 0, 0, 0.2);
            padding: 2rem 0;
            z-index: 999;
          }

          .nav-links.active {
            right: 0;
          }

          .navbar {
            background-color: rgba(10, 10, 10, 0.6) !important;
          }
        }

        .btn {
          transition: all 0.3s ease;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
        }

        .accent-red {
          color: var(--accent-red);
        }

        .bg-accent-red {
          background-color: var(--accent-red);
        }

        .bg-accent-green {
          background-color: var(--accent-green);
        }

        .bg-primary-black {
          background-color: var(--primary-black);
        }
      `}</style>

      <header className="fixed top-0 left-0 w-full z-50">
        <nav className={`navbar py-4 px-6 lg:px-12 flex justify-between items-center ${isNavbarScrolled ? 'scrolled' : ''}`}>
          <div className="logo text-3xl font-bold accent-red">Fitzo</div>

          <ul className="nav-links hidden md:flex space-x-10 absolute left-1/2 transform -translate-x-1/2">
            {navLinks.map((link) => (
              <li key={link.id} className={`nav-link-item ${link.underlineClass}`}>
                <a
                  href={`#${link.id}`}
                  className={`${link.colorClass} transition duration-300 font-medium text-white`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center space-x-4">
            {/* Notifications Bell */}
            {location.pathname === '/dashboard' && (
            <div className="relative">
              <button
                onClick={toggleNotifications}
                className="p-2 rounded-xl bg-gray-800 text-white border border-gray-700 hover:bg-gray-700 transition-colors relative"
                title="Notifications"
              >
                <Bell size={20} />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {notifications.filter(n => !n.read).length}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-gray-800 border border-gray-700 rounded-xl shadow-xl z-50">
                  <div className="p-4 border-b border-gray-700">
                    <h3 className="font-semibold text-white">Notifications</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-gray-400 text-center">No notifications</div>
                    ) : (
                      notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-3 border-b border-gray-700 hover:bg-gray-700 cursor-pointer transition-colors ${
                            !notification.read ? 'bg-gray-700/50' : ''
                          }`}
                          onClick={() => markNotificationAsRead(notification.id)}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-white text-sm">{notification.message}</p>
                              <p className="text-gray-400 text-xs mt-1">{notification.time}</p>
                            </div>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-red-500 rounded-full mt-1"></div>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  {notifications.length > 0 && (
                    <div className="p-2 border-t border-gray-700">
                      <button
                        onClick={clearAllNotifications}
                        className="w-full text-sm text-gray-400 hover:text-white text-center py-2"
                      >
                        Clear All
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            )}

            {currentUser ? (
              <>
                {currentUser?.role === 'admin' && location.pathname !== '/admin' && (
                  <button
                    onClick={() => navigate('/admin')}
                    className="get-started-btn bg-accent-blue hover:bg-cyan-600 text-white py-2 px-6 rounded-xl btn hidden md:block"
                  >
                    Admin
                  </button>
                )}
                {currentUser?.role !== 'admin' && location.pathname === '/dashboard' && (
                  <button
                    onClick={() => navigate('/fitness-profile')}
                    className="get-started-btn bg-accent-green hover:bg-green-600 text-white py-2 px-6 rounded-xl btn hidden md:block"
                  >
                    Edit Profile
                  </button>
                )}
                {currentUser?.role !== 'admin' && location.pathname === '/fitness-profile' && !location.state?.fromRegistration && (
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="get-started-btn bg-accent-blue hover:bg-blue-600 text-white py-2 px-6 rounded-xl btn hidden md:block"
                  >
                    Dashboard
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="get-started-btn bg-transparent border border-gray-400 hover:bg-white/10 text-white py-2 px-6 rounded-xl btn hidden md:block"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setAuthType('register');
                  setShowAuthModal(true);
                }}
                className="get-started-btn bg-accent-red hover:bg-red-600 text-white py-2 px-6 rounded-xl btn hidden md:block"
              >
                Get Started
              </button>
            )}

            <button
              className="menu-toggle md:hidden text-sm font-semibold focus:outline-none text-white border border-white/20 px-3 py-2 rounded-full"
              onClick={toggleMobileMenu}
            >
              Menu
            </button>
          </div>
        </nav>

        <div className={`mobile-menu md:hidden bg-gray-900/95 backdrop-blur-lg py-4 ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
          <ul className="flex flex-col space-y-4 text-center">
            {navLinks.map((link) => (
              <li key={`mobile-${link.id}`}>
                <a
                  href={`#${link.id}`}
                  className={`${link.colorClass} transition duration-300 font-medium py-2 block`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              {currentUser ? (
                <>
                  {currentUser?.role === 'admin' && location.pathname !== '/admin' && (
                    <button
                      onClick={() => {
                        navigate('/admin');
                        setIsMobileMenuOpen(false);
                      }}
                      className="get-started-btn-mobile bg-accent-blue hover:bg-cyan-600 text-white py-2 px-6 rounded-full btn mx-auto mt-2"
                    >
                      Admin
                    </button>
                  )}
                  {currentUser?.role !== 'admin' && location.pathname === '/dashboard' && (
                    <button
                      onClick={() => {
                        navigate('/fitness-profile');
                        setIsMobileMenuOpen(false);
                      }}
                      className="get-started-btn-mobile bg-accent-green hover:bg-green-600 text-white py-2 px-6 rounded-full btn mx-auto mt-2"
                    >
                      Edit Profile
                    </button>
                  )}
                  {currentUser?.role !== 'admin' && location.pathname === '/fitness-profile' && !location.state?.fromRegistration && (
                    <button
                      onClick={() => {
                        navigate('/dashboard');
                        setIsMobileMenuOpen(false);
                      }}
                      className="get-started-btn-mobile bg-accent-blue hover:bg-blue-600 text-white py-2 px-6 rounded-full btn mx-auto mt-2"
                    >
                      Dashboard
                    </button>
                  )}
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="get-started-btn-mobile bg-transparent border border-gray-400 hover:bg-white/10 text-white py-2 px-6 rounded-full btn mx-auto mt-2"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setAuthType('register');
                    setShowAuthModal(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="get-started-btn-mobile bg-accent-red hover:bg-red-600 text-white py-2 px-6 rounded-full btn mx-auto mt-2"
                >
                  Get Started
                </button>
              )}
            </li>
          </ul>
        </div>
      </header>

      {showAuthModal && (
        <AuthModal
          type={authType}
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
          onSwitch={setAuthType}
        />
      )}
    </>
  );
};

export default SharedNavbar;
