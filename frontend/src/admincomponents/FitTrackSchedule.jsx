import React, { useState, useEffect, useRef } from 'react';
import AdminSidebar from './AdminSidebar';
import SharedNavbar from '../Components/SharedNavbar';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

const FitTrackSchedule = ({ standalone = true, sidebarOpen = true }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showAddClassModal, setShowAddClassModal] = useState(false);
  const [showEditClassModal, setShowEditClassModal] = useState(false);
  const [showClassPreview, setShowClassPreview] = useState(false);
  const [selectedView, setSelectedView] = useState('week');
  const [selectedClassType, setSelectedClassType] = useState('all');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('afternoon');
  const [selectedClassTypeQuick, setSelectedClassTypeQuick] = useState('strength');
  const [currentWeek, setCurrentWeek] = useState('Oct 16 - Oct 22, 2023');
  const [previewClass, setPreviewClass] = useState(null);
  const [editingClassId, setEditingClassId] = useState(null);
  
  const dragGhostRef = useRef(null);

  // Calendar data
  const [calendarDays, setCalendarDays] = useState([]);

  // Upcoming classes data
  const [upcomingClasses, setUpcomingClasses] = useState([]);

  // New class form state
  const [newClass, setNewClass] = useState({
    name: '',
    type: '',
    difficulty: '',
    date: '',
    startTime: '',
    endTime: '',
    instructor: '',
    room: '',
    maxCapacity: 30,
    waitlistSize: 10,
    description: '',
    equipment: [],
    recurring: false,
    recurringType: 'weekly',
    recurringEndDate: '',
    videoLink: ''
  });

  // Equipment options
  const equipmentOptions = [
    'Mat', 'Dumbbells', 'Resistance Bands', 'Jump Rope',
    'Kettlebells', 'Yoga Blocks', 'Spin Shoes', 'Towel'
  ];

  // Room status data
  const [roomStatus, setRoomStatus] = useState([
    { name: 'Studio 1', status: 'available', capacity: 30, current: 0, nextClass: '10:30 AM' },
    { name: 'Weight Room', status: 'occupied', capacity: 20, current: 18, nextClass: '11:30 AM' },
    { name: 'Studio 2', status: 'available', capacity: 30, current: 0, nextClass: '5:00 PM' },
    { name: 'Hot Yoga', status: 'maintenance', capacity: 25, current: 0, nextClass: 'Tomorrow' },
    { name: 'Cycling', status: 'available', capacity: 25, current: 0, nextClass: '6:30 PM' }
  ]);

  // Instructor data
  const [instructors, setInstructors] = useState([
    { id: 1, name: 'Mark Johnson', specialty: 'HIIT', status: 'available', classes: 4, rating: 4.8, avatar: 'M' },
    { id: 2, name: 'Lisa Taylor', specialty: 'Strength', status: 'available', classes: 3, rating: 4.9, avatar: 'L' },
    { id: 3, name: 'Priya Sharma', specialty: 'Yoga', status: 'available', classes: 2, rating: 4.7, avatar: 'P' },
    { id: 4, name: 'Alex Chen', specialty: 'Cycling', status: 'limited', classes: 1, rating: 4.6, avatar: 'A' },
    { id: 5, name: 'Emma Davis', specialty: 'Pilates', status: 'unavailable', classes: 0, rating: 4.5, avatar: 'E' }
  ]);

  // Chart Data
  const weeklyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    attendance: [85, 92, 88, 95, 89, 92, 87],
    utilization: [78, 82, 75, 88, 80, 85, 79],
    revenue: [1250, 1450, 1350, 1600, 1400, 1550, 1300]
  };

  const classTypeData = {
    labels: ['HIIT', 'Strength', 'Yoga', 'Cycling', 'Pilates'],
    values: [35, 28, 25, 20, 15],
    colors: ['#ef4444', '#3b82f6', '#8b5cf6', '#eab308', '#10b981']
  };

  const peakHoursData = {
    labels: ['6-8 AM', '8-10 AM', '10-12 PM', '12-2 PM', '2-4 PM', '4-6 PM', '6-8 PM', '8-10 PM'],
    values: [45, 65, 55, 70, 60, 85, 95, 75]
  };

  useEffect(() => {
    // Fetch classes from API
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/classes');
      const data = await response.json();
      
      if (data.success && data.data) {
        const formattedClasses = data.data.map(cls => ({
          ...cls,
          id: cls._id,
          capacity: cls.maxCapacity || 30,
          booked: cls.booked || 0,
          time: `${cls.startTime} - ${cls.endTime}`
        }));
        setUpcomingClasses(formattedClasses);
      }
    } catch (error) {
      console.error('Error fetching classes:', error);
      toast.error('Failed to fetch classes');
    }
  };

  // Chart Configurations
  const attendanceChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#000000', titleColor: '#f3f4f6', bodyColor: '#d1d5db' }
    },
    scales: {
      y: { 
        grid: { color: 'rgba(255,255,255,0.1)' },
        ticks: { color: '#9ca3af' }
      },
      x: { 
        grid: { display: false },
        ticks: { color: '#9ca3af' }
      }
    },
    elements: { line: { tension: 0.4 } }
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#000000' }
    },
    scales: {
      y: { 
        grid: { color: 'rgba(255,255,255,0.1)' },
        ticks: { color: '#9ca3af' }
      },
      x: { 
        grid: { display: false },
        ticks: { color: '#9ca3af' }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        position: 'bottom',
        labels: { color: '#9ca3af', padding: 20, font: { size: 12 } }
      },
      tooltip: { backgroundColor: '#000000' }
    },
    cutout: '70%'
    
  };

  const attendanceChartData = {
    labels: weeklyData.labels,
    datasets: [{
      label: 'Attendance',
      data: weeklyData.attendance,
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      tension: 0.4
    }]
  };

  const utilizationChartData = {
    labels: weeklyData.labels,
    datasets: [{
      label: 'Utilization %',
      data: weeklyData.utilization,
      backgroundColor: '#10b981',
      borderRadius: 6
    }]
  };

  const revenueChartData = {
    labels: weeklyData.labels,
    datasets: [{
      label: 'Revenue ($)',
      data: weeklyData.revenue,
      borderColor: '#8b5cf6',
      backgroundColor: 'rgba(139, 92, 246, 0.1)',
      fill: true,
      tension: 0.4
    }]
  };

  const classTypeChartData = {
    labels: classTypeData.labels,
    datasets: [{
      data: classTypeData.values,
      backgroundColor: classTypeData.colors,
      borderWidth: 0
    }]
  };

  const peakHoursChartData = {
    labels: peakHoursData.labels,
    datasets: [{
      label: 'Peak Hours',
      data: peakHoursData.values,
      backgroundColor: '#eab308',
      borderRadius: 4
    }]
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const handleAddClass = () => setShowAddClassModal(true);

  const handleEditClass = (cls) => {
    setEditingClassId(cls._id || cls.id);
    setNewClass({
      name: cls.name,
      type: cls.type,
      difficulty: cls.difficulty || '',
      date: cls.date,
      startTime: cls.startTime,
      endTime: cls.endTime,
      instructor: cls.instructor,
      room: cls.room,
      maxCapacity: cls.maxCapacity || cls.capacity,
      waitlistSize: cls.waitlistSize || 10,
      description: cls.description || '',
      equipment: cls.equipment || [],
      recurring: cls.recurring || false,
      recurringType: cls.recurringType || 'weekly',
      recurringEndDate: cls.recurringEndDate || '',
      videoLink: cls.videoLink || ''
    });
    setShowEditClassModal(true);
  };

  const handleUpdateClass = async (e) => {
    e.preventDefault();
    if (!newClass.name || !newClass.type || !newClass.date || !newClass.startTime || 
        !newClass.endTime || !newClass.instructor || !newClass.room) {
      toast.error('Please fill in all required fields');
      return;
    }

    const updatedClass = {
      name: newClass.name,
      type: newClass.type,
      time: `${newClass.startTime} - ${newClass.endTime}`,
      startTime: newClass.startTime,
      endTime: newClass.endTime,
      room: newClass.room,
      maxCapacity: parseInt(newClass.maxCapacity),
      icon: getIconForClassType(newClass.type),
      color: getColorForClassType(newClass.type),
      instructor: newClass.instructor,
      date: newClass.date,
      difficulty: newClass.difficulty,
      description: newClass.description,
      equipment: newClass.equipment,
      recurring: newClass.recurring,
      recurringType: newClass.recurringType,
      recurringEndDate: newClass.recurringEndDate,
      waitlistSize: parseInt(newClass.waitlistSize),
      videoLink: newClass.videoLink || ''
    };

    try {
      const token = localStorage.getItem('accessToken');
      if (token) {
        const response = await fetch(`http://localhost:5000/api/admin/classes/${editingClassId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(updatedClass)
        });
        const data = await response.json();
        
        if (data.success) {
          setUpcomingClasses(prev => prev.map(c => 
            (c._id || c.id) === editingClassId ? { ...c, ...data.data } : c
          ));
          toast.success('Class updated successfully!');
        } else {
          toast.error('Failed to update class');
        }
      } else {
        setUpcomingClasses(prev => prev.map(c => 
          (c._id || c.id) === editingClassId ? { ...c, ...updatedClass } : c
        ));
        toast.success('Class updated successfully!');
      }
    } catch (error) {
      console.error('Error updating class:', error);
      toast.error('Error updating class');
      setUpcomingClasses(prev => prev.map(c => 
        (c._id || c.id) === editingClassId ? { ...c, ...updatedClass } : c
      ));
    }

    setShowEditClassModal(false);
    setEditingClassId(null);
    setNewClass({
      name: '', type: '', difficulty: '', date: '', startTime: '', endTime: '',
      instructor: '', room: '', maxCapacity: 30, waitlistSize: 10,
      description: '', equipment: [], recurring: false, recurringType: 'weekly', recurringEndDate: ''
    });
  };

  const handleDeleteClass = async (classId) => {
    const confirmDelete = () => {
      toast.info(
        <div>
          <p>Are you sure you want to delete this class?</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button
              onClick={() => { toast.dismiss(); performDelete(classId); }}
              style={{ padding: '5px 15px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
            >
              Delete
            </button>
            <button
              onClick={() => toast.dismiss()}
              style={{ padding: '5px 15px', background: '#6b7280', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
            >
              Cancel
            </button>
          </div>
        </div>,
        { autoClose: false, closeButton: false }
      );
    };

    const performDelete = async (classId) => {

    try {
      const token = localStorage.getItem('accessToken');
      if (token) {
        const response = await fetch(`http://localhost:5000/api/admin/classes/${classId}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        
        if (data.success) {
          setUpcomingClasses(prev => prev.filter(c => (c._id || c.id) !== classId));
          toast.success('Class deleted successfully!');
        } else {
          toast.error('Failed to delete class');
        }
      } else {
        setUpcomingClasses(prev => prev.filter(c => (c._id || c.id) !== classId));
        toast.success('Class deleted successfully!');
      }
    } catch (error) {
      console.error('Error deleting class:', error);
      toast.error('Error deleting class');
    }
    };

    confirmDelete();
  };

  const handleCreateClass = async (e) => {
    e.preventDefault();
    if (!newClass.name || !newClass.type || !newClass.date || !newClass.startTime || 
        !newClass.endTime || !newClass.instructor || !newClass.room) {
      toast.error('Please fill in all required fields');
      return;
    }

    const createdClass = {
      name: newClass.name,
      type: newClass.type,
      startTime: newClass.startTime,
      endTime: newClass.endTime,
      room: newClass.room,
      booked: 0,
      maxCapacity: parseInt(newClass.maxCapacity),
      icon: getIconForClassType(newClass.type),
      color: getColorForClassType(newClass.type),
      instructor: newClass.instructor,
      date: newClass.date,
      difficulty: newClass.difficulty,
      description: newClass.description,
      equipment: newClass.equipment,
      recurring: newClass.recurring,
      recurringType: newClass.recurringType,
      recurringEndDate: newClass.recurringEndDate,
      waitlistSize: parseInt(newClass.waitlistSize),
      videoLink: newClass.videoLink || ''
    };

    console.log('Creating class with data:', createdClass);
    console.log('Video Link being sent:', createdClass.videoLink);

    try {
      const response = await fetch('http://localhost:5000/api/admin/classes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(createdClass)
      });
      const data = await response.json();
      console.log('Server response:', data);
      
      if (data.success) {
        const newClassData = {
          ...data.data,
          id: data.data._id,
          capacity: data.data.maxCapacity,
          booked: 0,
          time: `${data.data.startTime} - ${data.data.endTime}`
        };
        console.log('New class data with videoLink:', newClassData.videoLink);
        setUpcomingClasses(prev => [newClassData, ...prev]);
        toast.success('Class created successfully!');
      } else {
        toast.error('Failed: ' + (data.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error: ' + error.message);
    }

    setShowAddClassModal(false);
    setNewClass({
      name: '', type: '', difficulty: '', date: '', startTime: '', endTime: '',
      instructor: '', room: '', maxCapacity: 30, waitlistSize: 10,
      description: '', equipment: [], recurring: false, recurringType: 'weekly', recurringEndDate: '', videoLink: ''
    });
  };

  const getIconForClassType = (type) => {
    const icons = { hiit: 'bolt', strength: 'dumbbell', yoga: 'spa', cardio: 'heart', cycling: 'bicycle', pilates: 'child' };
    return icons[type] || 'fitness';
  };

  const getColorForClassType = (type) => {
    const colors = { hiit: 'red', strength: 'blue', yoga: 'purple', cardio: 'pink', cycling: 'yellow', pilates: 'green' };
    return colors[type] || 'gray';
  };

  const getStatusBadge = (status) => {
    const badges = {
      available: { text: 'Available', class: 'badge-success' },
      occupied: { text: 'Occupied', class: 'badge-danger' },
      maintenance: { text: 'Maintenance', class: 'badge-warning' },
      limited: { text: 'Limited', class: 'badge-warning' },
      unavailable: { text: 'Unavailable', class: 'badge-danger' }
    };
    return badges[status] || { text: status, class: 'badge-neutral' };
  };

  return (
    <div className={`fittrack-schedule ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      <div className="main-layout">
        <main className="main-content" style={{ marginLeft: sidebarOpen ? '192px' : '0', transition: 'margin-left 0.3s ease' }}>
          {/* Top Bar */}
          <header className="top-bar">
            <div className="top-bar-left">
              <div className="search-box">
                <i className="fas fa-search"></i>
                <input type="text" placeholder="Search classes, instructors, or rooms..." />
              </div>
            </div>
            
            <div className="top-bar-right">
              <button className="theme-toggle" onClick={toggleTheme}>
                <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
              </button>
              <button className="btn" onClick={handleAddClass} style={{ background: '#ef4444', color: 'white', border: 'none', cursor: 'pointer', transition: 'all 0.2s', padding: '0.625rem 1.25rem', borderRadius: '0.75rem', fontWeight: '500', fontSize: '0.875rem' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <i className="fas fa-plus-circle"></i> Add Class
              </button>
              <div className="user-menu">
                <div className="user-avatar" style={{ background: '#ef4444' }}>FA</div>
                <span>Fit Admin</span>
                <i className="fas fa-chevron-down"></i>
              </div>
            </div>
          </header>

          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={true}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
          />

          {/* Main Content */}
          <div className="content-wrapper">
            {/* Header Stats - Pure Black Cards */}
            <div className="stats-grid">
              <div className="stat-card black-card">
                <div className="stat-icon blue"><i className="fas fa-calendar-check"></i></div>
                <div className="stat-info">
                  <span className="stat-label">Today's Classes</span>
                  <span className="stat-value">{upcomingClasses.filter(c => {
                    const today = new Date().toISOString().split('T')[0];
                    return c.date === today;
                  }).length}</span>
                </div>
              </div>
              <div className="stat-card black-card">
                <div className="stat-icon green"><i className="fas fa-users"></i></div>
                <div className="stat-info">
                  <span className="stat-label">Total Bookings</span>
                  <span className="stat-value">{upcomingClasses.reduce((sum, c) => sum + (c.booked || 0), 0)}</span>
                </div>
              </div>
              <div className="stat-card black-card">
                <div className="stat-icon purple"><i className="fas fa-chart-line"></i></div>
                <div className="stat-info">
                  <span className="stat-label">Attendance Rate</span>
                  <span className="stat-value">{upcomingClasses.length > 0 ? Math.round((upcomingClasses.reduce((sum, c) => sum + (c.booked || 0), 0) / upcomingClasses.reduce((sum, c) => sum + (c.capacity || c.maxCapacity || 30), 0)) * 100) : 0}%</span>
                </div>
              </div>
              <div className="stat-card black-card">
                <div className="stat-icon yellow"><i className="fas fa-clock"></i></div>
                <div className="stat-info">
                  <span className="stat-label">Total Classes</span>
                  <span className="stat-value">{upcomingClasses.length}</span>
                </div>
              </div>
            </div>

            {/* Charts Row 1 - Pure Black Cards */}
            <div className="charts-row">
              <div className="chart-card black-card large">
                <div className="card-header">
                  <h3>Weekly Attendance Trend</h3>
                  <select className="chart-select">
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 3 months</option>
                  </select>
                </div>
                <div className="chart-container">
                  <Line data={attendanceChartData} options={attendanceChartOptions} />
                </div>
              </div>
              <div className="chart-card black-card">
                <div className="card-header">
                  <h3>Class Distribution</h3>
                </div>
                <div className="chart-container doughnut">
                  <Doughnut data={classTypeChartData} options={doughnutOptions} />
                </div>
              </div>
              <div className="chart-card black-card">
                <div className="card-header">
                  <h3>Today's Schedule</h3>
                </div>
                <div className="today-schedule">
                  {upcomingClasses.filter(c => {
                    const today = new Date().toISOString().split('T')[0];
                    return c.date === today;
                  }).slice(0, 4).map((cls, idx) => (
                    <div key={idx} className="schedule-item">
                      <div className="schedule-time">{cls.startTime}</div>
                      <div className="schedule-details">
                        <div className="schedule-name">{cls.name}</div>
                        <div className="schedule-room">{cls.room} • {cls.instructor}</div>
                      </div>
                      <div className={`schedule-status ${cls.booked >= cls.maxCapacity ? 'full' : 'available'}`}>
                        {cls.booked >= cls.maxCapacity ? 'Full' : `${cls.maxCapacity - cls.booked} spots`}
                      </div>
                    </div>
                  ))}
                  {upcomingClasses.filter(c => {
                    const today = new Date().toISOString().split('T')[0];
                    return c.date === today;
                  }).length === 0 && (
                    <div className="no-schedule">No classes scheduled for today</div>
                  )}
                </div>
              </div>
            </div>

            {/* Charts Row 2 - Pure Black Cards */}
            <div className="charts-row">
              <div className="chart-card black-card">
                <div className="card-header">
                  <h3>Class Utilization</h3>
                </div>
                <div className="chart-container">
                  <Bar data={utilizationChartData} options={barChartOptions} />
                </div>
              </div>
              <div className="chart-card black-card">
                <div className="card-header">
                  <h3>Peak Hours Analysis</h3>
                </div>
                <div className="chart-container">
                  <Bar data={peakHoursChartData} options={barChartOptions} />
                </div>
              </div>
              <div className="chart-card black-card">
                <div className="card-header">
                  <h3>Revenue Trend</h3>
                </div>
                <div className="chart-container">
                  <Line data={revenueChartData} options={attendanceChartOptions} />
                </div>
              </div>
            </div>

            {/* Schedule Controls */}
            <div className="schedule-controls">
              <div className="view-selector black-bg">
                {['Week', 'Day', 'Month', 'List'].map(view => (
                  <button key={view} className={`view-btn ${selectedView === view.toLowerCase() ? 'active' : ''}`}
                    onClick={() => setSelectedView(view.toLowerCase())}>
                    {view} View
                  </button>
                ))}
              </div>
              <div className="date-navigation">
                <button className="nav-btn black-card"><i className="fas fa-chevron-left"></i></button>
                <span className="current-week">{currentWeek}</span>
                <button className="nav-btn black-card"><i className="fas fa-chevron-right"></i></button>
                <button className="btn btn-outline black-card">Today</button>
              </div>
            </div>

            {/* Calendar - Pure Black Card */}
            <div className="calendar-section black-card">
              <div className="calendar-grid">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <div key={day} className="calendar-header black-bg">{day}</div>
                ))}
                {Array.from({ length: 35 }, (_, i) => (
                  <div key={i} className={`calendar-cell ${i % 7 > 4 ? 'weekend' : ''} ${i === 16 ? 'today' : ''} black-card`}>
                    <span className="date">{i + 1}</span>
                    {i === 16 && (
                      <>
                        <div className="event">HIIT Burn • 7 AM</div>
                        <div className="event">Yoga Flow • 5 PM</div>
                      </>
                    )}
                    {i === 17 && <div className="event">Strength • 9 AM</div>}
                    {i === 18 && <div className="event">Spin Class • 6 PM</div>}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Grid - Pure Black Cards */}
            <div className="bottom-grid">
              {/* Upcoming Classes - Pure Black Card */}
              <div className="card black-card">
                <div className="card-header">
                  <h3>Upcoming Classes</h3>
                  <button className="btn btn-text">View All</button>
                </div>
                <div className="class-list">
                  {upcomingClasses.map(cls => (
                    <div key={cls._id || cls.id} className="class-item black-bg">
                      <div className={`class-icon ${cls.color}`}>
                        <i className={`fas fa-${cls.icon}`}></i>
                      </div>
                      <div className="class-info">
                        <h4>{cls.name}</h4>
                        <p>{cls.time} • {cls.room}</p>
                        <p className="instructor">Instructor: {cls.instructor}</p>
                      </div>
                      <div className="class-stats">
                        <span className="booked">{cls.booked}/{cls.capacity || cls.maxCapacity}</span>
                        <span className="percentage">{Math.round((cls.booked/(cls.capacity || cls.maxCapacity))*100)}%</span>
                      </div>
                      <div className="class-actions">
                        <button className="action-icon-btn" onClick={() => handleEditClass(cls)} title="Edit">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="action-icon-btn delete" onClick={() => handleDeleteClass(cls._id || cls.id)} title="Delete">
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Room Status - Pure Black Card */}
              <div className="card black-card">
                <div className="card-header">
                  <h3>Room Status</h3>
                  <button className="btn btn-text">Refresh</button>
                </div>
                <div className="room-list">
                  {roomStatus.map((room, i) => (
                    <div key={i} className="room-item black-bg">
                      <div className="room-info">
                        <h4>{room.name}</h4>
                        <p>Capacity: {room.capacity}</p>
                      </div>
                      <span className={`badge ${getStatusBadge(room.status).class}`}>
                        {getStatusBadge(room.status).text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructor Availability - Pure Black Card */}
              <div className="card black-card">
                <div className="card-header">
                  <h3>Instructor Availability</h3>
                  <button className="btn btn-text">View All</button>
                </div>
                <div className="instructor-list">
                  {instructors.map(inst => (
                    <div key={inst.id} className="instructor-item black-bg">
                      <div className="instructor-info">
                        <div className="avatar">{inst.avatar}</div>
                        <div>
                          <h4>{inst.name}</h4>
                          <p>{inst.specialty} • ⭐ {inst.rating}</p>
                        </div>
                      </div>
                      <span className={`badge ${getStatusBadge(inst.status).class}`}>
                        {getStatusBadge(inst.status).text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions - Pure Black Card */}
              <div className="card black-card">
                <div className="card-header">
                  <h3>Quick Actions</h3>
                </div>
                <div className="actions-grid">
                  <button className="action-btn black-bg"><i className="fas fa-calendar-plus"></i><span>Bulk Schedule</span></button>
                  <button className="action-btn black-bg"><i className="fas fa-user-clock"></i><span>Instructor Shift</span></button>
                  <button className="action-btn black-bg"><i className="fas fa-file-export"></i><span>Export</span></button>
                  <button className="action-btn black-bg"><i className="fas fa-bell"></i><span>Reminders</span></button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Edit Class Modal - Pure Black */}
      {showEditClassModal && (
        <div className="modal-overlay" onClick={() => setShowEditClassModal(false)}>
          <div className="modal-content black-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3><i className="fas fa-edit"></i> Edit Class</h3>
              <button className="modal-close" onClick={() => setShowEditClassModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleUpdateClass} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Class Name *</label>
                  <input type="text" className="black-bg" name="name" value={newClass.name} onChange={e => setNewClass({...newClass, name: e.target.value})} placeholder="e.g., HIIT Burn" required />
                </div>
                <div className="form-group">
                  <label>Class Type *</label>
                  <select className="black-bg" name="type" value={newClass.type} onChange={e => setNewClass({...newClass, type: e.target.value})} required>
                    <option value="">Select Type</option>
                    <option value="hiit">HIIT</option>
                    <option value="strength">Strength</option>
                    <option value="yoga">Yoga</option>
                    <option value="cycling">Cycling</option>
                    <option value="pilates">Pilates</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date *</label>
                  <input type="date" className="black-bg" name="date" value={newClass.date} onChange={e => setNewClass({...newClass, date: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Time *</label>
                  <div className="time-inputs">
                    <input type="time" className="black-bg" name="startTime" value={newClass.startTime} onChange={e => setNewClass({...newClass, startTime: e.target.value})} required />
                    <span>to</span>
                    <input type="time" className="black-bg" name="endTime" value={newClass.endTime} onChange={e => setNewClass({...newClass, endTime: e.target.value})} required />
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Instructor *</label>
                  <select className="black-bg" name="instructor" value={newClass.instructor} onChange={e => setNewClass({...newClass, instructor: e.target.value})} required>
                    <option value="">Select Instructor</option>
                    {instructors.map(inst => (
                      <option key={inst.id} value={inst.name}>{inst.name} - {inst.specialty}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Room *</label>
                  <select className="black-bg" name="room" value={newClass.room} onChange={e => setNewClass({...newClass, room: e.target.value})} required>
                    <option value="">Select Room</option>
                    <option value="Studio 1">Studio 1 (30)</option>
                    <option value="Studio 2">Studio 2 (30)</option>
                    <option value="Weight Room">Weight Room (20)</option>
                    <option value="Cycling">Cycling (25)</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Max Members</label>
                  <input type="number" className="black-bg" name="maxCapacity" value={newClass.maxCapacity} onChange={e => setNewClass({...newClass, maxCapacity: e.target.value})} min="1" max="100" />
                </div>
                <div className="form-group">
                  <label>Waitlist Size</label>
                  <input type="number" className="black-bg" name="waitlistSize" value={newClass.waitlistSize} onChange={e => setNewClass({...newClass, waitlistSize: e.target.value})} min="0" max="50" />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea className="black-bg" name="description" value={newClass.description} onChange={e => setNewClass({...newClass, description: e.target.value})} rows="3" placeholder="Class description..."></textarea>
              </div>

              <div className="form-group">
                <label>Video Link (YouTube/Vimeo)</label>
                <input type="url" className="black-bg" name="videoLink" value={newClass.videoLink} onChange={e => setNewClass({...newClass, videoLink: e.target.value})} placeholder="https://www.youtube.com/embed/..." />
              </div>

              <div className="form-group">
                <label>Equipment Needed</label>
                <div className="equipment-grid">
                  {equipmentOptions.map(item => (
                    <label key={item} className="checkbox">
                      <input type="checkbox" checked={newClass.equipment.includes(item)} 
                        onChange={() => setNewClass({
                          ...newClass,
                          equipment: newClass.equipment.includes(item) 
                            ? newClass.equipment.filter(e => e !== item)
                            : [...newClass.equipment, item]
                        })} />
                      {item}
                    </label>
                  ))}
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline black-card" onClick={() => setShowEditClassModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Update Class</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Class Modal - Pure Black */}
      {showAddClassModal && (
        <div className="modal-overlay" onClick={() => setShowAddClassModal(false)}>
          <div className="modal-content black-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3><i className="fas fa-plus-circle"></i> Schedule New Class</h3>
              <button className="modal-close" onClick={() => setShowAddClassModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleCreateClass} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Class Name *</label>
                  <input type="text" className="black-bg" name="name" value={newClass.name} onChange={e => setNewClass({...newClass, name: e.target.value})} placeholder="e.g., HIIT Burn" required />
                </div>
                <div className="form-group">
                  <label>Class Type *</label>
                  <select className="black-bg" name="type" value={newClass.type} onChange={e => setNewClass({...newClass, type: e.target.value})} required>
                    <option value="">Select Type</option>
                    <option value="hiit">HIIT</option>
                    <option value="strength">Strength</option>
                    <option value="yoga">Yoga</option>
                    <option value="cycling">Cycling</option>
                    <option value="pilates">Pilates</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date *</label>
                  <input type="date" className="black-bg" name="date" value={newClass.date} onChange={e => setNewClass({...newClass, date: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Time *</label>
                  <div className="time-inputs">
                    <input type="time" className="black-bg" name="startTime" value={newClass.startTime} onChange={e => setNewClass({...newClass, startTime: e.target.value})} required />
                    <span>to</span>
                    <input type="time" className="black-bg" name="endTime" value={newClass.endTime} onChange={e => setNewClass({...newClass, endTime: e.target.value})} required />
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Instructor *</label>
                  <select className="black-bg" name="instructor" value={newClass.instructor} onChange={e => setNewClass({...newClass, instructor: e.target.value})} required>
                    <option value="">Select Instructor</option>
                    {instructors.map(inst => (
                      <option key={inst.id} value={inst.name}>{inst.name} - {inst.specialty}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Room *</label>
                  <select className="black-bg" name="room" value={newClass.room} onChange={e => setNewClass({...newClass, room: e.target.value})} required>
                    <option value="">Select Room</option>
                    <option value="Studio 1">Studio 1 (30)</option>
                    <option value="Studio 2">Studio 2 (30)</option>
                    <option value="Weight Room">Weight Room (20)</option>
                    <option value="Cycling">Cycling (25)</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Max Members</label>
                  <input type="number" className="black-bg" name="maxCapacity" value={newClass.maxCapacity} onChange={e => setNewClass({...newClass, maxCapacity: e.target.value})} min="1" max="100" />
                </div>
                <div className="form-group">
                  <label>Waitlist Size</label>
                  <input type="number" className="black-bg" name="waitlistSize" value={newClass.waitlistSize} onChange={e => setNewClass({...newClass, waitlistSize: e.target.value})} min="0" max="50" />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea className="black-bg" name="description" value={newClass.description} onChange={e => setNewClass({...newClass, description: e.target.value})} rows="3" placeholder="Class description..."></textarea>
              </div>

              <div className="form-group">
                <label>Video Link (YouTube/Vimeo)</label>
                <input type="url" className="black-bg" name="videoLink" value={newClass.videoLink} onChange={e => setNewClass({...newClass, videoLink: e.target.value})} placeholder="https://www.youtube.com/embed/..." />
              </div>

              <div className="form-group">
                <label>Equipment Needed</label>
                <div className="equipment-grid">
                  {equipmentOptions.map(item => (
                    <label key={item} className="checkbox">
                      <input type="checkbox" checked={newClass.equipment.includes(item)} 
                        onChange={() => setNewClass({
                          ...newClass,
                          equipment: newClass.equipment.includes(item) 
                            ? newClass.equipment.filter(e => e !== item)
                            : [...newClass.equipment, item]
                        })} />
                      {item}
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="checkbox">
                  <input type="checkbox" name="recurring" checked={newClass.recurring} 
                    onChange={e => setNewClass({...newClass, recurring: e.target.checked})} />
                  Recurring Class
                </label>
              </div>

              {newClass.recurring && (
                <div className="form-row">
                  <div className="form-group">
                    <label>Repeat</label>
                    <select className="black-bg" name="recurringType" value={newClass.recurringType} onChange={e => setNewClass({...newClass, recurringType: e.target.value})}>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>End Date</label>
                    <input type="date" className="black-bg" name="recurringEndDate" value={newClass.recurringEndDate} onChange={e => setNewClass({...newClass, recurringEndDate: e.target.value})} />
                  </div>
                </div>
              )}

              <div className="modal-footer">
                <button type="button" className="btn btn-outline black-card" onClick={() => setShowAddClassModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Class</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Styles */}
      <style jsx>{`
        .fittrack-schedule {
          min-height: 100vh;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: #000000;
          color: #f3f4f6;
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
          transition: margin-left 0.3s ease;
        }

        /* Pure Black Card Class */
        .black-card {
          background: #000000 !important;
          border: 1px solid #1f2937;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5);
        }

        .black-bg {
          background: #000000 !important;
          border: 1px solid #1f2937;
        }

        /* Top Bar */
        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background: #000000;
          border-bottom: 1px solid #1f2937;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .top-bar-left {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .sidebar-toggle {
          background: none;
          border: none;
          color: #9ca3af;
          font-size: 1.25rem;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 0.5rem;
          transition: all 0.2s;
        }

        .sidebar-toggle:hover {
          background: #1f2937;
          color: #f3f4f6;
        }

        .search-box {
          display: flex;
          align-items: center;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.75rem;
          padding: 0.5rem 1rem;
          width: 300px;
        }

        .search-box i {
          color: #9ca3af;
          margin-right: 0.75rem;
        }

        .search-box input {
          background: none;
          border: none;
          color: #f3f4f6;
          width: 100%;
          outline: none;
          font-size: 0.875rem;
        }

        .search-box input::placeholder {
          color: #6b7280;
        }

        .top-bar-right {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .theme-toggle {
          background: #000000;
          border: 1px solid #1f2937;
          color: #fbbf24;
          width: 40px;
          height: 40px;
          border-radius: 0.75rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .theme-toggle:hover {
          background: #1f2937;
        }

        .btn {
          padding: 0.625rem 1.25rem;
          border-radius: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          border: none;
          font-size: 0.875rem;
          transition: all 0.2s;
        }

        .btn-primary {
          background: #3b82f6;
          color: white;
        }

        .btn-primary:hover {
          background: #2563eb;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }

        .btn-outline {
          background: #000000;
          border: 1px solid #1f2937;
          color: #f3f4f6;
        }

        .btn-outline:hover {
          background: #1f2937;
        }

        .btn-text {
          background: none;
          border: none;
          color: #3b82f6;
          cursor: pointer;
          font-size: 0.875rem;
        }

        .btn-text:hover {
          text-decoration: underline;
        }

        .user-menu {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem 1rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .user-menu:hover {
          background: #1f2937;
        }

        .user-avatar {
          width: 32px;
          height: 32px;
          background: #3b82f6;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: white;
        }

        /* Content Wrapper */
        .content-wrapper {
          padding: 2rem;
        }

        /* Stats Grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          border-radius: 1rem;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          border-color: #3b82f6;
        }

        .stat-icon {
          width: 50px;
          height: 50px;
          border-radius: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }

        .stat-icon.blue {
          background: rgba(59, 130, 246, 0.2);
          color: #3b82f6;
        }

        .stat-icon.green {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
        }

        .stat-icon.purple {
          background: rgba(139, 92, 246, 0.2);
          color: #8b5cf6;
        }

        .stat-icon.yellow {
          background: rgba(245, 158, 11, 0.2);
          color: #f59e0b;
        }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.875rem;
          color: #9ca3af;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 600;
        }

        /* Charts */
        .charts-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .charts-row:first-of-type {
          grid-template-columns: 2fr 1fr 1fr;
        }

        .chart-card {
          border-radius: 1rem;
          padding: 1.5rem;
        }

        .chart-card.large {
          grid-column: span 1;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .card-header h3 {
          margin: 0;
          font-size: 1rem;
          font-weight: 500;
          color: #f3f4f6;
        }

        .chart-select {
          background: #000000;
          border: 1px solid #1f2937;
          color: #f3f4f6;
          padding: 0.375rem 0.75rem;
          border-radius: 0.5rem;
          font-size: 0.75rem;
          cursor: pointer;
          outline: none;
        }

        .chart-container {
          height: 200px;
          position: relative;
        }

        .chart-container.doughnut {
          height: 220px;
        }

        /* Today's Schedule */
        .today-schedule {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .schedule-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          background: #0a0a0a;
          border-radius: 0.5rem;
          border: 1px solid #1f2937;
          transition: all 0.2s;
        }

        .schedule-item:hover {
          border-color: #3b82f6;
        }

        .schedule-time {
          font-size: 0.875rem;
          font-weight: 600;
          color: #3b82f6;
          min-width: 50px;
        }

        .schedule-details {
          flex: 1;
        }

        .schedule-name {
          font-size: 0.875rem;
          font-weight: 500;
          margin-bottom: 0.25rem;
        }

        .schedule-room {
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .schedule-status {
          font-size: 0.75rem;
          padding: 0.25rem 0.5rem;
          border-radius: 0.375rem;
          font-weight: 500;
        }

        .schedule-status.available {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
        }

        .schedule-status.full {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .no-schedule {
          text-align: center;
          padding: 2rem;
          color: #9ca3af;
          font-size: 0.875rem;
        }

        /* Schedule Controls */
        .schedule-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 2rem 0 1.5rem;
        }

        .view-selector {
          display: flex;
          gap: 0.5rem;
          padding: 0.25rem;
          border-radius: 0.75rem;
          border: 1px solid #1f2937;
        }

        .view-btn {
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          border: none;
          background: none;
          color: #9ca3af;
          cursor: pointer;
          font-size: 0.875rem;
          transition: all 0.2s;
        }

        .view-btn.active {
          background: #3b82f6;
          color: white;
        }

        .date-navigation {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .nav-btn {
          width: 36px;
          height: 36px;
          border-radius: 0.5rem;
          border: 1px solid #1f2937;
          background: #000000;
          color: #f3f4f6;
          cursor: pointer;
          transition: all 0.2s;
        }

        .nav-btn:hover {
          background: #1f2937;
        }

        .current-week {
          font-size: 0.875rem;
          color: #f3f4f6;
        }

        /* Calendar */
        .calendar-section {
          border-radius: 1rem;
          padding: 1.5rem;
          margin-bottom: 2rem;
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 0.5rem;
        }

        .calendar-header {
          text-align: center;
          padding: 0.75rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: #9ca3af;
          border-radius: 0.5rem;
          border: 1px solid #1f2937;
        }

        .calendar-cell {
          border-radius: 0.5rem;
          padding: 0.75rem;
          min-height: 100px;
          transition: all 0.2s;
        }

        .calendar-cell:hover {
          border-color: #3b82f6;
          transform: translateY(-2px);
        }

        .calendar-cell.today {
          border: 2px solid #3b82f6;
        }

        .calendar-cell.weekend {
          background: #0a0a0a;
        }

        .date {
          display: block;
          font-size: 0.875rem;
          font-weight: 500;
          margin-bottom: 0.5rem;
          color: #9ca3af;
        }

        .event {
          background: #0a0a0a;
          padding: 0.25rem 0.5rem;
          border-radius: 0.375rem;
          font-size: 0.75rem;
          margin-bottom: 0.25rem;
          border-left: 3px solid #3b82f6;
          cursor: pointer;
          transition: all 0.2s;
        }

        .event:hover {
          background: #1f2937;
          transform: translateX(2px);
        }

        /* Bottom Grid */
        .bottom-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .card {
          border-radius: 1rem;
          padding: 1.5rem;
        }

        /* Class List */
        .class-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .class-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem;
          border-radius: 0.75rem;
          transition: all 0.2s;
        }

        .class-item:hover {
          transform: translateX(4px);
          border-color: #3b82f6;
        }

        .class-actions {
          display: flex;
          gap: 0.5rem;
        }

        .action-icon-btn {
          width: 32px;
          height: 32px;
          border-radius: 0.5rem;
          border: 1px solid #1f2937;
          background: #000000;
          color: #3b82f6;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .action-icon-btn:hover {
          background: #1f2937;
          transform: scale(1.1);
        }

        .action-icon-btn.delete {
          color: #ef4444;
        }

        .action-icon-btn.delete:hover {
          background: rgba(239, 68, 68, 0.1);
        }

        .class-icon {
          width: 45px;
          height: 45px;
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.25rem;
        }

        .class-icon.red { background: #ef4444; }
        .class-icon.blue { background: #3b82f6; }
        .class-icon.purple { background: #8b5cf6; }
        .class-icon.yellow { background: #eab308; }

        .class-info {
          flex: 1;
        }

        .class-info h4 {
          margin: 0 0 0.25rem;
          font-size: 0.875rem;
        }

        .class-info p {
          margin: 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .instructor {
          font-size: 0.75rem;
          color: #6b7280;
        }

        .class-stats {
          text-align: right;
        }

        .booked {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .percentage {
          font-size: 0.75rem;
          color: #10b981;
        }

        /* Room List */
        .room-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .room-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          border-radius: 0.5rem;
        }

        .room-info h4 {
          margin: 0 0 0.25rem;
          font-size: 0.875rem;
        }

        .room-info p {
          margin: 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        /* Instructor List */
        .instructor-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .instructor-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          border-radius: 0.5rem;
        }

        .instructor-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .avatar {
          width: 35px;
          height: 35px;
          background: #3b82f6;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: white;
        }

        .instructor-info h4 {
          margin: 0 0 0.25rem;
          font-size: 0.875rem;
        }

        .instructor-info p {
          margin: 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        /* Badges */
        .badge {
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .badge-success {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
        }

        .badge-danger {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .badge-warning {
          background: rgba(245, 158, 11, 0.2);
          color: #f59e0b;
        }

        .badge-neutral {
          background: #1f2937;
          color: #9ca3af;
        }

        /* Quick Actions */
        .actions-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
        }

        .action-btn {
          padding: 1rem;
          border: 1px solid #1f2937;
          border-radius: 0.75rem;
          color: #f3f4f6;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.2s;
          background: #000000;
          min-height: 80px;
        }

        .action-btn:hover {
          border-color: #3b82f6;
          transform: translateY(-2px);
        }

        .action-btn i {
          font-size: 1.25rem;
          color: #3b82f6;
          display: block;
        }

        .action-btn span {
          font-size: 0.75rem;
          text-align: center;
          display: block;
        }

        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal-content {
          border-radius: 1rem;
          width: 90%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid #1f2937;
        }

        .modal-header h3 {
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.125rem;
        }

        .modal-close {
          background: none;
          border: none;
          color: #9ca3af;
          font-size: 1.25rem;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 0.5rem;
          transition: all 0.2s;
        }

        .modal-close:hover {
          background: #1f2937;
          color: #f3f4f6;
        }

        .modal-form {
          padding: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .form-group {
          margin-bottom: 1rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
          color: #9ca3af;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 0.625rem;
          border-radius: 0.5rem;
          border: 1px solid #1f2937;
          color: #f3f4f6;
          font-size: 0.875rem;
          outline: none;
          transition: all 0.2s;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #3b82f6;
        }

        .time-inputs {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 0.5rem;
          align-items: center;
        }

        .time-inputs span {
          color: #9ca3af;
          font-size: 0.875rem;
        }

        .equipment-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.5rem;
        }

        .checkbox {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          cursor: pointer;
        }

        .checkbox input[type="checkbox"] {
          width: auto;
        }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid #1f2937;
        }



        /* Responsive */
        @media (max-width: 1200px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .charts-row {
            grid-template-columns: 1fr !important;
          }
          
          .bottom-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .top-bar {
            flex-direction: column;
            gap: 1rem;
          }
          
          .search-box {
            width: 100%;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .bottom-grid {
            grid-template-columns: 1fr;
          }
          
          .schedule-controls {
            flex-direction: column;
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default FitTrackSchedule;