import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import DashboardNavbar from '../components/DashboardNavbar';
import AdminDashboard from './AdminDashboard';
import MembersManagement from './MembersManagement';
import WorkoutsManagement from './WorkoutsManagement';
import FitTrackReports from './FitTrackReports';
import FitTrackSettings from './FitTrackSettings';
import FitTrackSchedule from './FitTrackSchedule';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      setSidebarOpen(window.innerWidth >= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const renderContent = () => {
    const path = location.pathname;
    
    if (path === '/admin') {
      return <AdminDashboard standalone={false} sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />;
    } else if (path === '/admin/members') {
      return <MembersManagement standalone={false} sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />;
    } else if (path === '/admin/workouts') {
      return <WorkoutsManagement standalone={false} sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />;
    } else if (path === '/admin/reports') {
      return <FitTrackReports standalone={false} sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />;
    } else if (path === '/admin/settings') {
      return <FitTrackSettings standalone={false} sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />;
    } else if (path === '/admin/schedule') {
      return <FitTrackSchedule standalone={false} sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />;
    }
    
    return <AdminDashboard standalone={false} sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />;
  };

  return (
    <div className="fittrack-settings dark-theme">
      <DashboardNavbar isAdmin={true} onToggleSidebar={toggleSidebar} />
      <div className="main-layout" style={{ paddingTop: '5rem', height: '100vh', display: 'flex', position: 'relative' }}>
        <AdminSidebar isOpen={sidebarOpen} />
        <main className="main-content" style={{ 
          marginLeft: sidebarOpen ? '66px' : '0', 
          transition: 'margin-left 0.3s ease',
          flex: 1,
          overflow: 'auto'
        }}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
