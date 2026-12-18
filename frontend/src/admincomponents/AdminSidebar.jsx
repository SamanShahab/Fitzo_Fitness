import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Dumbbell, 
  Apple, 
  Calendar, 
  FileText, 
  Settings,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Users2,
  Dumbbell as DumbbellIcon,
  Apple as AppleIcon,
  Calendar as CalendarIcon,
  FileText as FileTextIcon,
  Settings as SettingsIcon
 } from 'lucide-react';

const AdminSidebar = ({ isOpen = true }) => {
  const location = useLocation();

  const navLinkClass = (path) => {
    const isActive = location.pathname === path;
    return `flex items-center px-4 py-3 transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-blue-500/20 to-cyan-400/20 border-l-4 border-accent-blue text-white'
        : 'text-gray-400 hover:bg-gray-900 hover:text-white hover:border-l-2 hover:border-gray-600'
    }`;
  };

  return (
    <aside
      className="sidebar w-48 shadow-lg z-40 fixed top-20 bottom-0 flex flex-col bg-black border-r border-gray-800 rounded-r-xl"
      id="sidebar"
      style={{ 
        top: '5rem',
        transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.3s ease'
      }}
    >
      <div className="p-4">
        <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-400">
          fitzo
        </h1>
        <p className="text-gray-400 text-sm mt-1">Fitness Admin v3.2</p>
      </div>

      <nav className="mt-6 flex-1 overflow-y-auto">
        <div className="px-4 mb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Dashboard
          </p>
        </div>
        <Link to="/admin" className={navLinkClass('/admin')}>
          <BarChart3 size={20} className="mr-3" /> Analytics
        </Link>
        <Link to="/admin/members" className={navLinkClass('/admin/members')}>
          <Users2 size={20} className="mr-3" /> Members
        </Link>
        <Link to="/admin/workouts" className={navLinkClass('/admin/workouts')}>
          <DumbbellIcon size={20} className="mr-3" /> Workouts
        </Link>

        <div className="px-4 mb-4 mt-8">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Management
          </p>
        </div>
        <Link to="/admin/schedule" className={navLinkClass('/admin/schedule')}>
          <CalendarIcon size={20} className="mr-3" /> Class Schedule
        </Link>
        <Link to="/admin/reports" className={navLinkClass('/admin/reports')}>
          <FileTextIcon size={20} className="mr-3" /> Reports
        </Link>
        <Link to="/admin/settings" className={navLinkClass('/admin/settings')}>
          <SettingsIcon size={20} className="mr-3" /> Settings
        </Link>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-red-500 to-red-400 flex items-center justify-center text-white font-bold pulse-animation">
              FA
            </div>
            <div className="ml-3">
              <p className="font-semibold text-white">Fitness Admin</p>
              <p className="text-sm text-gray-400">admin@fittrack.com</p>
            </div>
          </div>
          <Link to="/admin/settings" className="p-2 rounded-lg bg-black border border-gray-800 text-gray-400 hover:border-gray-700 hover:text-white transition-colors">
            <SettingsIcon size={18} />
          </Link>
        </div>
      </div>

      <style>{`
        .sidebar {
          background: #000000 !important;
        }
        
        /* Custom scrollbar for sidebar */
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
        
        /* Pulse animation for admin avatar */
        .pulse-animation {
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(239, 68, 68, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(239, 68, 68, 0);
          }
        }
      `}</style>
    </aside>
  );
};

export default AdminSidebar;