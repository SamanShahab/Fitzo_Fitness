import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Dumbbell, Calendar, Crown, Footprints, UserCircle, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';

const Header = ({ userData }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [user, setUser] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (userData) {
      setUser(userData);
      setSubscription(userData.subscription);
      return;
    }
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setSubscription(parsedUser.subscription);
      } catch (error) {
        console.error("Error parsing user data", error);
      }
    }
  }, [userData]);

  useEffect(() => {
    fetchUpcomingClasses();
    const interval = setInterval(fetchUpcomingClasses, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchUpcomingClasses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/admin/classes');
      if (response.data.success) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const upcoming = response.data.data
          .filter(cls => {
            const classDate = new Date(cls.date);
            classDate.setHours(0, 0, 0, 0);
            return classDate >= today;
          })
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .slice(0, 5);
        
        const readNotifications = JSON.parse(localStorage.getItem('readNotifications') || '[]');
        const newNotifications = upcoming
          .filter(cls => !readNotifications.includes(cls._id))
          .map(cls => ({
            id: cls._id,
            message: `New class: ${cls.name} on ${new Date(cls.date).toLocaleDateString()} at ${cls.startTime}`,
            read: false
          }));
        
        setNotifications(newNotifications);
      }
    } catch (error) {
      console.error('Error fetching classes:', error);
    }
  };

  const markAsRead = (notificationId) => {
    const readNotifications = JSON.parse(localStorage.getItem('readNotifications') || '[]');
    if (!readNotifications.includes(notificationId)) {
      readNotifications.push(notificationId);
      localStorage.setItem('readNotifications', JSON.stringify(readNotifications));
    }
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const clearAllNotifications = () => {
    const readNotifications = JSON.parse(localStorage.getItem('readNotifications') || '[]');
    notifications.forEach(n => {
      if (!readNotifications.includes(n.id)) {
        readNotifications.push(n.id);
      }
    });
    localStorage.setItem('readNotifications', JSON.stringify(readNotifications));
    setNotifications([]);
    setShowNotifications(false);
  };

  useEffect(() => {
    // First try to load from localStorage
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser.image || parsedUser.profileImage?.url) {
          setProfileImage(parsedUser.image || parsedUser.profileImage?.url);
        }
      } catch (error) {
        console.error('Error parsing user data', error);
      }
    }

    // Then try to fetch from API
    const fetchProfileImage = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) return;
      try {
        const response = await fetch('http://localhost:5000/api/profile/me', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (data.success && data.data?.image) {
          setProfileImage(data.data.image);
          // Update localStorage with new image
          if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            parsedUser.image = data.data.image;
            localStorage.setItem('currentUser', JSON.stringify(parsedUser));
          }
        }
      } catch (error) {
        console.error('Error fetching profile image:', error);
      }
    };
    fetchProfileImage();
  }, []);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/dashboard' },
    { id: 'exercises', label: 'Exercises', icon: <Dumbbell size={18} />, path: '/exercises' },
    { id: 'schedule', label: 'Schedule', icon: <Calendar size={18} />, path: '/schedule' },
    { id: 'workout-tracker', label: 'Workout Tracker', icon: <Footprints size={18} />, path: '/workout-tracker' },
  ];

  const isActive = (path) => {
    if (path === '/') return currentPath === path;
    return currentPath.startsWith(path);
  };

  return (
    <header className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center overflow-hidden">
            {(profileImage || user?.profileImage?.url || user?.image) ? (
              <img 
                src={profileImage || user?.profileImage?.url || user?.image} 
                alt={user?.name || 'User'} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error('Image load error');
                  e.target.style.display = 'none';
                }}
              />
            ) : (
              <span className="text-xl font-bold text-gray-400">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'F'}
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">{user?.name ? user.name.toUpperCase() : "FITZO"}</h1>
        </div>
        
        <div className="flex items-center gap-3">
          {currentPath !== '/profile' && (
            <Link
              to="/profile"
              className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white px-4 py-2 rounded-lg font-medium flex items-center card-hover transition-all"
            >
              <UserCircle size={18} className="mr-2" /> Edit Profile
            </Link>
          )}
          {subscription && subscription.status === 'active' ? (
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/30 px-4 py-2 rounded-lg">
                <div className="flex items-center gap-2">
                  <Crown size={18} className="text-green-400" />
                  <div>
                    <p className="text-xs text-gray-400">Active Plan</p>
                    <p className="text-sm font-semibold text-white">{subscription.planName}</p>
                  </div>
                </div>
              </div>
              <Link
                to="/subscription-plans"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 py-2 rounded-lg font-medium flex items-center card-hover"
              >
                <Crown size={18} className="mr-2" /> Upgrade
              </Link>
            </div>
          ) : (
            <Link
              to="/subscription-plans"
              className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-4 py-2 rounded-lg font-medium flex items-center card-hover"
            >
              <Crown size={18} className="mr-2" /> Subscribe Now
            </Link>
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-4 md:gap-6 mt-4">
        {tabs.map(tab => (
          <Link
            key={tab.id}
            to={tab.path}
            className={`flex items-center font-medium transition-colors ${
              isActive(tab.path)
                ? 'text-red-400 font-semibold' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.icon}
            <span className="ml-2">{tab.label}</span>
          </Link>
        ))}
      </div>
    </header>
  );
};

export default Header;