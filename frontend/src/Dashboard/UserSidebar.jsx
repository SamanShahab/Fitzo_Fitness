import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Dumbbell, Calendar, Footprints, UserCircle, Crown, Video } from 'lucide-react';

const UserSidebar = ({ isOpen = true }) => {
  const location = useLocation();

  const navLinkClass = (path) => {
    const isActive = location.pathname === path;
    return `flex items-center px-4 py-3 transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-red-500/20 to-red-400/20 border-l-4 border-red-400 text-white'
        : 'text-gray-400 hover:bg-gray-900 hover:text-white hover:border-l-2 hover:border-gray-600'
    }`;
  };

  return (
    <aside
      className="sidebar w-48 shadow-lg z-40 fixed top-20 bottom-0 flex flex-col bg-black border-r border-gray-800 rounded-r-xl"
      style={{ 
        top: '5rem',
        transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.3s ease'
      }}
    >
      <div className="p-4">
        <h1 className="text-2xl font-bold" style={{ color: '#ef4444' }}>
          fitzo
        </h1>
        <p className="text-gray-400 text-sm mt-1">Your Fitness Hub</p>
      </div>

      <nav className="mt-6 flex-1 overflow-y-auto">
        <Link to="/dashboard" className={navLinkClass('/dashboard')}>
          <LayoutDashboard size={20} className="mr-3" /> Dashboard
        </Link>
        <Link to="/exercises" className={navLinkClass('/exercises')}>
          <Dumbbell size={20} className="mr-3" /> Exercises
        </Link>
        <Link to="/classes" className={navLinkClass('/classes')}>
          <Video size={20} className="mr-3" /> Classes
        </Link>
        <Link to="/schedule" className={navLinkClass('/schedule')}>
          <Calendar size={20} className="mr-3" /> Schedule
        </Link>
        <Link to="/workout-tracker" className={navLinkClass('/workout-tracker')}>
          <Footprints size={20} className="mr-3" /> Tracker
        </Link>
        <Link to="/profile" className={navLinkClass('/profile')}>
          <UserCircle size={20} className="mr-3" /> Profile
        </Link>
        <Link to="/subscription-plans" className={navLinkClass('/subscription-plans')}>
          <Crown size={20} className="mr-3" /> Plans
        </Link>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button onClick={() => { localStorage.removeItem('currentUser'); window.location.href = '/login'; }} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.75rem 1rem', background: 'linear-gradient(135deg, rgba(239,68,68,0.1), rgba(220,38,38,0.1))', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', color: '#ef4444', fontWeight: '600', fontSize: '0.875rem', cursor: 'pointer', transition: 'all 0.3s ease', boxShadow: '0 2px 8px rgba(239,68,68,0.1)' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(239,68,68,0.2), rgba(220,38,38,0.2))'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(239,68,68,0.2)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(239,68,68,0.1), rgba(220,38,38,0.1))'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(239,68,68,0.1)'; }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          Logout
        </button>
      </div>

      <style>{`
        .sidebar {
          background: #000000 !important;
        }
        
        .sidebar ::-webkit-scrollbar {
          width: 4px;
        }
        
        .sidebar ::-webkit-scrollbar-track {
          background: #1f2937;
        }
        
        .sidebar ::-webkit-scrollbar-thumb {
          background: #3b82f6;
          border-radius: 2px;
        }
        
        .sidebar ::-webkit-scrollbar-thumb:hover {
          background: #2563eb;
        }
      `}</style>
    </aside>
  );
};

export default UserSidebar;
