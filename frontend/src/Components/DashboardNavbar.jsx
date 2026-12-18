import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Menu } from 'lucide-react';

export default function DashboardNavbar({ isAdmin = false, onToggleSidebar, showSidebarToggle = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing user:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      const storageKey = isAdmin ? 'adminNotifications' : 'userNotifications';
      const storedNotifications = JSON.parse(localStorage.getItem(storageKey) || '[]');
      
      // Only show unread notifications from storage
      const unreadNotifications = storedNotifications.filter(n => !n.read);
      
      setNotifications(unreadNotifications);
    }
  }, [currentUser, isAdmin]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  const markNotificationAsRead = (id) => {
    const storageKey = isAdmin ? 'adminNotifications' : 'userNotifications';
    const storedNotifications = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    // Mark as read in storage
    const updatedNotifications = storedNotifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    );
    localStorage.setItem(storageKey, JSON.stringify(updatedNotifications));
    
    // Update state - remove read notification
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const clearAllNotifications = () => {
    const storageKey = isAdmin ? 'adminNotifications' : 'userNotifications';
    const storedNotifications = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    // Mark all as read in storage
    const updatedNotifications = storedNotifications.map(notif => ({ ...notif, read: true }));
    localStorage.setItem(storageKey, JSON.stringify(updatedNotifications));
    
    // Clear state
    setNotifications([]);
    setShowNotifications(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const adminLinks = [
    { path: '/admin', label: 'Dashboard' },
    { path: '/admin/members', label: 'Members' },
    { path: '/admin/workouts', label: 'Workouts' },
    { path: '/admin/nutrition', label: 'Nutrition' },
    { path: '/admin/schedule', label: 'Schedule' }
  ];

  const userLinks = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/exercises', label: 'Exercises' },
    { path: '/schedule', label: 'Schedule' },
    { path: '/workout-tracker', label: 'Tracker' }
  ];

  const links = isAdmin ? adminLinks : userLinks;

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: scrolled ? 'rgba(10, 10, 10, 0.95)' : 'rgba(10, 10, 10, 0.8)',
      backdropFilter: 'blur(20px)',
      borderBottom: scrolled ? '1px solid rgba(255, 136, 0, 0.2)' : '1px solid rgba(255, 255, 255, 0.1)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      padding: scrolled ? '0.8rem 2rem' : '1.2rem 2rem',
      boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.3)' : 'none'
    }}>
      <style>{`
        @keyframes logoFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes glow{0%,100%{box-shadow:0 0 20px rgba(255,136,0,0.3)}50%{box-shadow:0 0 30px rgba(255,136,0,0.6)}}
        .nav-link{position:relative;transition:all 0.3s cubic-bezier(0.4,0,0.2,1)}
        .nav-link::after{content:'';position:absolute;bottom:-5px;left:0;width:0;height:2px;background:#ef4444;transition:width 0.3s cubic-bezier(0.4,0,0.2,1)}
        .nav-link:hover::after,.nav-link.active::after{width:100%}
        .nav-link.active{background:rgba(59,130,246,0.15);border:1px solid rgba(59,130,246,0.3);box-shadow:0 0 20px rgba(59,130,246,0.2)}
      `}</style>

      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {(isAdmin || showSidebarToggle) && onToggleSidebar && (
            <button onClick={onToggleSidebar} style={{ padding: '0.5rem', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', color: 'white', cursor: 'pointer', transition: 'all 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'; e.currentTarget.style.transform = 'scale(1.05)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; e.currentTarget.style.transform = 'scale(1)'; }}>
              <Menu size={20} />
            </button>
          )}
          <Link to={isAdmin ? '/admin' : '/dashboard'} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <div style={{ width: scrolled ? '45px' : '50px', height: scrolled ? '45px' : '50px', background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)', transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.15) rotate(5deg)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.6)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1) rotate(0deg)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.4)'; }}>
              <span style={{ fontSize: scrolled ? '1.5rem' : '1.8rem', fontWeight: '900', color: 'white', textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)', transition: 'all 0.3s ease' }}>F</span>
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: scrolled ? '1.3rem' : '1.5rem', fontWeight: '900', background: 'linear-gradient(135deg, #ef4444 0%, #ffffff 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '0.05em', transition: 'all 0.3s ease' }}>FITZO</h1>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.6)', fontWeight: '300', letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'all 0.3s ease' }}>FITNESS</p>
            </div>
          </Link>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {links.map((link, index) => (
              <Link key={link.path} to={link.path} className={`nav-link ${location.pathname === link.path ? 'active' : ''}`} style={{ color: 'white', textDecoration: 'none', fontSize: '1rem', fontWeight: '600', padding: '0.6rem 1.2rem', borderRadius: '8px', transition: 'all 0.3s', border: '1px solid transparent', animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both` }} onMouseEnter={(e) => { if (!e.currentTarget.classList.contains('active')) { e.currentTarget.style.background = 'rgba(59,130,246,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; } }} onMouseLeave={(e) => { if (!e.currentTarget.classList.contains('active')) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; } }}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Notifications Bell */}
          <div style={{ position: 'relative' }}>
            <button onClick={toggleNotifications} style={{ padding: '0.5rem', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: 'white', cursor: 'pointer', transition: 'all 0.3s', position: 'relative' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              <Bell size={20} />
              {notifications.filter(n => !n.read).length > 0 && (
                <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: '#ef4444', color: 'white', fontSize: '0.7rem', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600' }}>
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>

            {showNotifications && (
              <div style={{ position: 'absolute', right: 0, marginTop: '0.5rem', width: '320px', background: '#1a1a1a', border: '1px solid rgba(255, 136, 0, 0.3)', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)', zIndex: 1000 }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid rgba(255, 136, 0, 0.2)' }}>
                  <h3 style={{ fontWeight: '600', color: 'white', margin: 0 }}>Notifications</h3>
                </div>
                <div style={{ maxHeight: '256px', overflowY: 'auto' }}>
                  {notifications.length === 0 ? (
                    <div style={{ padding: '1rem', textAlign: 'center', color: '#9ca3af' }}>No notifications</div>
                  ) : (
                    notifications.map((notification) => (
                      <div key={notification.id} onClick={() => markNotificationAsRead(notification.id)} style={{ padding: '0.75rem', borderBottom: '1px solid rgba(255, 136, 0, 0.1)', cursor: 'pointer', background: !notification.read ? 'rgba(255, 136, 0, 0.05)' : 'transparent', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 136, 0, 0.1)'} onMouseLeave={(e) => e.currentTarget.style.background = !notification.read ? 'rgba(255, 136, 0, 0.05)' : 'transparent'}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                          <div>
                            <p style={{ color: 'white', fontSize: '0.875rem', margin: '0 0 0.25rem 0' }}>{notification.message}</p>
                            <p style={{ color: '#9ca3af', fontSize: '0.75rem', margin: 0 }}>{notification.time}</p>
                          </div>
                          {!notification.read && (
                            <div style={{ width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%', marginTop: '4px' }}></div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
                {notifications.length > 0 && (
                  <div style={{ padding: '0.5rem', borderTop: '1px solid rgba(255, 136, 0, 0.2)' }}>
                    <button onClick={clearAllNotifications} style={{ width: '100%', fontSize: '0.875rem', color: '#9ca3af', background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}>
                      Clear All
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <button onClick={handleLogout} style={{ padding: '0.7rem 1.8rem', background: '#ef4444', border: 'none', borderRadius: '25px', color: 'white', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 5px 15px rgba(239, 68, 68, 0.3)', transition: 'all 0.3s', position: 'relative', overflow: 'hidden' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(239, 68, 68, 0.5)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 5px 15px rgba(239, 68, 68, 0.3)'; }}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
