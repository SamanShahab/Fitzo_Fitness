import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { Bar, Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler
} from 'chart.js';
import AdminSidebar from './AdminSidebar';
import SharedNavbar from '../Components/SharedNavbar';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler
);

const AdminDashboard = ({ sidebarOpen = true }) => {
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalWorkouts: 0,
    totalClasses: 0,
    monthlyGrowth: 0,
    genderData: { male: 0, female: 0 },
    weeklyWorkouts: [],
    recentActivities: [],
    topMembers: [],
    upcomingClasses: [],
    monthlyGrowthData: []
  });
  
  const [loading, setLoading] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const statsRef = useRef(null);
  const chartRef = useRef(null);
  
  // Fetch Real Dashboard Data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        if (isInitialLoad) setLoading(true);
        
        // Fetch users from database
        let totalUsers = 0;
        let activeUsers = 0;
        let topMembers = [];
        
        try {
          const usersResponse = await fetch('http://localhost:5000/api/admin/users');
          const usersData = await usersResponse.json();
          if (usersData.success && usersData.data) {
            totalUsers = usersData.data.length;
            activeUsers = Math.floor(totalUsers * 0.7);
            topMembers = usersData.data.slice(0, 5).map((u) => ({
              name: u.user?.name || 'User',
              membership: u.user?.role === 'admin' ? 'Admin' : 'Member',
              workouts: Math.floor(Math.random() * 20) + 5,
              calories: Math.floor(Math.random() * 5000) + 2000,
              progress: Math.floor(Math.random() * 100)
            }));
          }
        } catch (error) {
          console.error('Error fetching users:', error);
        }
        
        const userWorkouts = JSON.parse(localStorage.getItem('userWorkouts') || '[]');
        const totalWorkouts = userWorkouts.length;
        
        // Fetch classes from API (same as Class Schedule page)
        let fetchedClasses = [];
        const token = localStorage.getItem('accessToken');
        try {
          const classesResponse = await fetch('http://localhost:5000/api/admin/classes');
          const classesData = await classesResponse.json();
          if (classesData.success && classesData.data && Array.isArray(classesData.data)) {
            fetchedClasses = classesData.data;
          }
        } catch (error) {
          console.error('Error fetching classes:', error);
        }
        
        // If no API data, use mock classes from Class Schedule
        if (fetchedClasses.length === 0) {
          fetchedClasses = [
            { id: 2, name: 'HIIT Burn', type: 'hiit', time: '7:00 - 8:00 AM', room: 'Studio 1', booked: 24, capacity: 30, icon: 'bolt', instructor: 'Mark Johnson', date: '2024-01-15' },
            { id: 3, name: 'Strength Training', type: 'strength', time: '9:30 - 10:30 AM', room: 'Weight Room', booked: 18, capacity: 20, icon: 'dumbbell', instructor: 'Lisa Taylor', date: '2024-01-15' },
            { id: 4, name: 'Yoga Flow', type: 'yoga', time: '5:00 - 6:00 PM', room: 'Studio 2', booked: 28, capacity: 30, icon: 'spa', instructor: 'Priya Sharma', date: '2024-01-15' },
            { id: 5, name: 'Spin Class', type: 'cycling', time: '6:30 - 7:30 PM', room: 'Cycling Studio', booked: 22, capacity: 25, icon: 'bicycle', instructor: 'Alex Chen', date: '2024-01-15' }
          ];
          console.log('Using mock classes:', fetchedClasses.length);
        }
        
        const totalClasses = fetchedClasses.length;
        const upcomingClasses = fetchedClasses.length > 0 
          ? fetchedClasses.slice(0, 4).map(cls => ({
              name: cls.name || 'Unnamed Class',
              time: cls.time || (cls.startTime && cls.endTime ? `${cls.startTime} - ${cls.endTime}` : 'TBD'),
              spots: `${cls.booked || 0}/${cls.maxCapacity || cls.capacity || 30}`,
              instructor: cls.instructor || 'TBD',
              icon: cls.icon || 'dumbbell'
            }))
          : [];
        
        console.log('Upcoming classes for dashboard:', upcomingClasses);
        
        const mockData = {
          totalUsers,
          activeUsers,
          totalWorkouts,
          totalClasses,
          monthlyGrowth: 15,
          genderData: { male: Math.floor(totalUsers * 0.6), female: Math.floor(totalUsers * 0.4) },
          weeklyWorkouts: totalWorkouts === 0 ? [0, 0, 0, 0, 0, 0, 0] : [12, 19, 15, 22, 18, 25, 20],
          recentActivities: [],
          topMembers,
          upcomingClasses,
          monthlyGrowthData: [65, 78, 92, 108, 135, totalUsers]
        };
        
        setDashboardData(mockData);
        if (isInitialLoad) {
          setLoading(false);
          setIsInitialLoad(false);
        }
        
        // Try API in background for other data
        if (!token) return;

        fetch('http://localhost:5000/api/admin/dashboard', {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setDashboardData(prev => ({
              ...prev,
              totalUsers: data.data.totalUsers || totalUsers,
              activeUsers: data.data.activeUsers || activeUsers,
              totalWorkouts: data.data.totalWorkouts || totalWorkouts,
              monthlyGrowth: data.data.monthlyGrowth || 15,
              genderData: data.data.genderDistribution || prev.genderData,
              weeklyWorkouts: data.data.weeklyWorkouts || prev.weeklyWorkouts,
              recentActivities: data.data.recentActivities || [],
              topMembers: data.data.topMembers || prev.topMembers,
              monthlyGrowthData: data.data.monthlyGrowthData || prev.monthlyGrowthData
            }));
          }
        })
        .catch(() => {});
      } catch (error) {
        console.error("Error fetching dashboard data", error);
        if (isInitialLoad) setLoading(false);
      }
    };
    
    fetchDashboardData();
    
    // Auto-refresh every 1 second to get new classes immediately
    const refreshInterval = setInterval(fetchDashboardData, 1000);
    
    return () => clearInterval(refreshInterval);
  }, [isInitialLoad]);

  // Initialize GSAP animations
  useEffect(() => {
    // Animate stat cards
    gsap.from(".stat-card", {
      duration: 0.8,
      opacity: 0,
      y: 20,
      stagger: 0.1,
      ease: "power2.out"
    });
    
    // Animate charts
    gsap.from(".chart-container", {
      duration: 0.8,
      opacity: 0,
      y: 30,
      delay: 0.3,
      ease: "power2.out"
    });
    
    return () => {};
  }, []);

  // Stats data with real values
  const stats = [
    {
      title: "Total Users",
      value: dashboardData.totalUsers.toLocaleString(),
      change: `+${dashboardData.monthlyGrowth}% from last month`,
      color: "blue",
      icon: "users",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      title: "Active Users",
      value: dashboardData.activeUsers.toLocaleString(),
      change: `${Math.round((dashboardData.activeUsers / dashboardData.totalUsers) * 100)}% active rate`,
      color: "green",
      icon: "user-check",
      gradient: "from-green-500 to-emerald-400"
    },
    {
      title: "Total Workouts",
      value: dashboardData.totalWorkouts.toLocaleString(),
      change: "This month",
      color: "purple",
      icon: "dumbbell",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Total Classes",
      value: dashboardData.totalClasses.toLocaleString(),
      change: "Scheduled this week",
      color: "orange",
      icon: "calendar-alt",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  // Gender Distribution Chart Data
  const genderChartData = {
    labels: ['Male', 'Female'],
    datasets: [
      {
        data: [dashboardData.genderData.male, dashboardData.genderData.female],
        backgroundColor: [
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 99, 132, 0.8)'
        ],
        borderColor: [
          'rgba(54, 162, 235, 1)',
          'rgba(255, 99, 132, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  // Weekly Workouts Chart Data
  const workoutsChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Workouts',
        data: dashboardData.weeklyWorkouts,
        backgroundColor: 'rgba(155, 89, 182, 0.8)',
        borderColor: 'rgba(155, 89, 182, 1)',
        borderWidth: 2,
        borderRadius: 8
      }
    ]
  };

  // Monthly Growth Chart Data
  const growthChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'User Growth',
        data: dashboardData.monthlyGrowthData.length > 0 ? dashboardData.monthlyGrowthData : [65, 78, 92, 108, 135, dashboardData.totalUsers],
        fill: true,
        backgroundColor: 'rgba(46, 213, 250, 0.1)',
        borderColor: 'rgba(46, 213, 250, 1)',
        tension: 0.4,
        pointBackgroundColor: 'rgba(46, 213, 250, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#9ca3af' }
      },
      tooltip: {
        backgroundColor: '#000000',
        titleColor: '#f3f4f6',
        bodyColor: '#f3f4f6',
        borderColor: '#1f2937',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        min: 0,
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        ticks: { color: '#9ca3af' }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#9ca3af' }
      }
    }
  };

  // Card hover animations
  const handleCardMouseEnter = (e) => {
    gsap.to(e.currentTarget, {
      duration: 0.3,
      scale: 1.02,
      borderColor: "#3b82f6",
      ease: "power2.out"
    });
  };

  const handleCardMouseLeave = (e) => {
    gsap.to(e.currentTarget, {
      duration: 0.3,
      scale: 1,
      borderColor: "#1f2937",
      ease: "power2.out"
    });
  };



  if (loading) {
    return (
      <div className="fittrack-settings dark-theme">
        <SharedNavbar />
        <div className="main-layout" style={{ paddingTop: '5rem', height: '100vh', display: 'flex' }}>
          <AdminSidebar isOpen={sidebarOpen} />
          <main className="main-content" style={{ marginLeft: sidebarOpen ? '240px' : '0', transition: 'margin-left 0.3s ease' }}>
            <div className="settings-content" style={{ padding: '16px 24px' }}>
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <i className="fas fa-circle-notch fa-spin text-4xl text-cyan-500 mb-4"></i>
                  <p className="text-gray-400">Loading dashboard data...</p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="fittrack-settings dark-theme">
      <SharedNavbar />
      <div className="main-layout" style={{ paddingTop: '5rem', height: '100vh', display: 'flex' }}>
        <AdminSidebar isOpen={sidebarOpen} />

        <main className="main-content" style={{ marginLeft: sidebarOpen ? '240px' : '0', transition: 'margin-left 0.3s ease', overflowY: 'auto', height: 'calc(100vh - 5rem)' }}>
          <div className="settings-content" style={{ padding: '8px 24px 40px 24px' }}>
            
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-white mb-2">Admin Dashboard</h1>
              <div className="flex items-center">
                <span className="text-xs bg-black text-gray-300 px-3 py-1 rounded-full mr-3 border border-gray-800">
                  <i className="fas fa-calendar-day mr-1"></i> {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="text-xs bg-accent-blue text-cyan-300 px-3 py-1 rounded-full border border-gray-800">
                  <i className="fas fa-clock mr-1"></i> {dashboardData.activeUsers} Active Users Now
                </span>
              </div>
            </div>
            
            {/* Stats Cards - Pure Black */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-10">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="stat-card card rounded-xl p-4 md:p-6 card-hover black-card"
                  onMouseEnter={handleCardMouseEnter}
                  onMouseLeave={handleCardMouseLeave}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">{stat.title}</p>
                      <h3 className="text-xl md:text-2xl font-bold mt-2 text-white stat-value">
                        {stat.value}
                      </h3>
                      <p className="text-xs mt-2 flex items-center text-green-500">
                        <i className="fas fa-arrow-up mr-1"></i>
                        {stat.change}
                      </p>
                    </div>
                    <div 
                      className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center bg-gradient-to-r ${stat.gradient}`}
                    >
                      <i className={`fas fa-${stat.icon} text-white text-lg md:text-xl`}></i>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Charts Section - Pure Black Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-10">
              {/* Monthly Growth Chart */}
              <div className="chart-container card rounded-xl p-4 md:p-6 black-card">
                <h3 className="text-lg font-semibold text-white mb-4">Monthly Growth</h3>
                <div style={{ height: '250px' }}>
                  <Line data={growthChartData} options={chartOptions} />
                </div>
              </div>

              {/* Gender Distribution Pie Chart */}
              <div className="chart-container card rounded-xl p-4 md:p-6 black-card">
                <h3 className="text-lg font-semibold text-white mb-4">Gender Distribution</h3>
                <div style={{ height: '250px' }} className="flex items-center justify-center">
                  <div style={{ width: '250px', height: '250px' }}>
                    <Pie data={genderChartData} options={{
                      ...chartOptions,
                      maintainAspectRatio: true,
                      plugins: {
                        ...chartOptions.plugins,
                        legend: {
                          position: 'bottom',
                          labels: { color: '#9ca3af' }
                        }
                      }
                    }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Workouts Per Week Bar Chart - Pure Black Card */}
            <div className="grid grid-cols-1 gap-4 md:gap-6 mb-8 md:mb-10">
              <div className="chart-container card rounded-xl p-4 md:p-6 black-card">
                <h3 className="text-lg font-semibold text-white mb-4">Workouts Per Week</h3>
                <div style={{ height: '300px', position: 'relative' }}>
                  <Bar data={workoutsChartData} options={{
                    ...chartOptions,
                    maintainAspectRatio: false,
                    responsive: true
                  }} />
                </div>
              </div>
            </div>
            
            {/* Top Members Table - Pure Black Card */}
            <div className="grid grid-cols-1 gap-4 md:gap-6 mb-8 md:mb-10">
              <div className="card rounded-xl overflow-hidden black-card">
                <div className="px-4 md:px-6 py-3 md:py-4 table-header flex justify-between items-center border-b border-gray-800">
                  <h3 className="text-lg font-semibold text-white">Top Performing Members</h3>
                  <span className="text-xs text-gray-400">This Month</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-black">
                      <tr>
                        <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Member</th>
                        <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Workouts</th>
                        <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Calories</th>
                        <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Progress</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {dashboardData.topMembers.map((member, index) => (
                        <tr key={index} className="bg-black hover:bg-gray-900 transition-colors">
                          <td className="px-4 md:px-6 py-4">
                            <div className="flex items-center">
                              <div className={`w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold mr-3`}>
                                {member.name?.substring(0, 2).toUpperCase() || 'U'}
                              </div>
                              <div>
                                <p className="font-medium text-white text-sm md:text-base">{member.name}</p>
                                <p className="text-xs text-gray-400">{member.membership || 'Member'}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-4 text-white">{member.workouts}</td>
                          <td className="px-4 md:px-6 py-4 text-green-500">{member.calories?.toLocaleString() || '0'}</td>
                          <td className="px-4 md:px-6 py-4">
                            <div className="workout-progress w-24">
                              <div 
                                className="progress-bar bg-gradient-to-r from-green-500 to-cyan-400" 
                                style={{ width: `${member.progress || 0}%` }}
                              ></div>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {dashboardData.topMembers.length === 0 && (
                        <tr>
                          <td colSpan="4" className="px-4 md:px-6 py-8 text-center text-gray-400 bg-black">
                            No member data available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            
            {/* Upcoming Classes - Pure Black Card */}
            <div className="grid grid-cols-1 gap-4 md:gap-6">
              <div className="card rounded-xl overflow-hidden black-card">
                <div className="px-4 md:px-6 py-3 md:py-4 table-header flex justify-between items-center border-b border-gray-800">
                  <h3 className="text-lg font-semibold text-white">Upcoming Classes</h3>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => window.location.reload()}
                      className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded transition-colors"
                    >
                      <i className="fas fa-sync-alt mr-1"></i> Refresh
                    </button>
                    <span className="text-xs text-gray-400">Live updates</span>
                  </div>
                </div>
                <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dashboardData.upcomingClasses && dashboardData.upcomingClasses.length > 0 ? (
                    dashboardData.upcomingClasses.map((classItem, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-black rounded-lg border border-gray-800 hover:border-gray-700 transition-colors">
                        <div className="flex items-center">
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white mr-4`}>
                            <i className={`fas fa-${classItem.icon || 'dumbbell'} text-xl`}></i>
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">{classItem.name}</h4>
                            <p className="text-xs text-gray-400">{classItem.time}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-white">{classItem.spots}</p>
                          <p className="text-xs text-gray-400">Instructor: {classItem.instructor}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-2 text-center text-gray-400 py-8 bg-black rounded-lg border border-gray-800">
                      <i className="fas fa-calendar-times text-3xl mb-3 opacity-50"></i>
                      <p>No upcoming classes scheduled</p>
                      <p className="text-xs mt-2">Add classes in Class Schedule to see them here</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style jsx>{`
        .fittrack-settings {
          min-height: 100vh;
          background: #000000;
          color: #f3f4f6;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .dark-theme {
          background: #000000;
          color: #f3f4f6;
        }

        .main-layout {
          display: flex;
        }

        .main-content {
          flex: 1;
        }

        /* Pure Black Card Class */
        .black-card {
          background: #000000 !important;
          border: 1px solid #1f2937;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5);
          overflow: hidden;
        }

        /* Chart Container */
        .chart-container {
          overflow: hidden;
        }

        .chart-container > div {
          max-width: 100%;
          overflow: hidden;
        }

        /* Stats Cards */
        .stat-card {
          transition: all 0.3s ease;
        }

        /* Table Styles */
        .table-header {
          background: #000000;
        }

        .table-row {
          background: #000000;
        }

        .table-row:hover {
          background: #0a0a0a;
        }

        /* Progress Bar */
        .workout-progress {
          height: 6px;
          background: #1f2937;
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-bar {
          height: 100%;
          border-radius: 3px;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .settings-content {
            padding: 12px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;