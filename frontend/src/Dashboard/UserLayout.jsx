import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import UserSidebar from './UserSidebar';
import DashboardNavbar from '../Components/DashboardNavbar';
import Header from './Header';

const UserLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
      setSidebarOpen(window.innerWidth >= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div style={{ minHeight: '100vh', background: '#000' }}>
      <DashboardNavbar showSidebarToggle={true} onToggleSidebar={toggleSidebar} />
      <div style={{ paddingTop: '5rem', height: '100vh', display: 'flex', position: 'relative' }}>
        <UserSidebar isOpen={sidebarOpen} />
        <main style={{ 
          marginLeft: sidebarOpen ? '234px' : '0', 
          transition: 'margin-left 0.3s ease',
          flex: 1,
          overflow: 'auto',
          padding: '2rem'
        }}>
          <Header />
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
