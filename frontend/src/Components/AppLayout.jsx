import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, LayoutDashboard, Dumbbell, Calendar, Footprints, LogOut } from 'lucide-react';
import SharedNavbar from './SharedNavbar';

const AppLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 font-inter">
      <SharedNavbar />

      <button
        onClick={() => setIsSidebarOpen((prev) => !prev)}
        className="md:hidden fixed top-24 left-4 z-40 p-2 rounded-lg border border-gray-700 hover:bg-gray-800 text-white bg-black/70"
        aria-label="Toggle sidebar"
      >
        {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <div className="flex relative pt-20">
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-30 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        <aside
          className={`w-64 min-h-screen border-r border-gray-800 bg-black/40 z-40
            ${isSidebarOpen ? 'block fixed left-0 top-20 pt-6' : 'hidden'}
            md:block md:static md:pt-0`}
        >
          <div className="p-6">
            <div className="text-sm text-gray-400 mb-4">Menu</div>
            <div className="space-y-2">
              <NavLink
                to="/dashboard"
                className={({ isActive }) => `flex items-center w-full text-left px-3 py-2 rounded-lg ${
                    isActive ? 'bg-gray-900/60 text-white' : 'hover:bg-gray-900/40 text-gray-300'
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                <LayoutDashboard size={18} className="mr-3" />
                Dashboard
              </NavLink>
              <NavLink
                to="/workout-tracker"
                className={({ isActive }) => `flex items-center w-full text-left px-3 py-2 rounded-lg ${
                    isActive ? 'bg-gray-900/60 text-white' : 'hover:bg-gray-900/40 text-gray-300'
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                <Footprints size={18} className="mr-3" />
                Workouts
              </NavLink>
              <NavLink
                to="/exercises"
                className={({ isActive }) => `flex items-center w-full text-left px-3 py-2 rounded-lg ${
                    isActive ? 'bg-gray-900/60 text-white' : 'hover:bg-gray-900/40 text-gray-300'
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                <Dumbbell size={18} className="mr-3" />
                Exercises
              </NavLink>
              <NavLink
                to="/schedule"
                className={({ isActive }) => `flex items-center w-full text-left px-3 py-2 rounded-lg ${
                    isActive ? 'bg-gray-900/60 text-white' : 'hover:bg-gray-900/40 text-gray-300'
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                <Calendar size={18} className="mr-3" />
                Schedule
              </NavLink>
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-900/40 text-gray-300 flex items-center"
              >
                <LogOut size={18} className="mr-3" />
                Logout
              </button>
            </div>
          </div>
        </aside>

        <div className="container mx-auto p-4 md:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
