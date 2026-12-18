import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import AdminSidebar from './AdminSidebar';
import SharedNavbar from '../Components/SharedNavbar';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const FitTrackReports = ({ sidebarOpen = true }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showUserProgressModal, setShowUserProgressModal] = useState(false);
  const [dateRange, setDateRange] = useState('30');
  const [reportType, setReportType] = useState('all');
  const [showCustomDate, setShowCustomDate] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [members, setMembers] = useState([]);

  // Key metrics data
  const [metrics, setMetrics] = useState({
    revenue: { value: 24580, change: 12.5, target: 85, trend: 'up' },
    newMembers: { value: 142, change: 8.2, target: 72, trend: 'up' },
    attendance: { value: 92, change: -0.5, target: 88, trend: 'neutral' },
    retention: { value: 88, change: -2.3, target: 93, trend: 'down' },
    subscriptions: { value: 0, change: 0, target: 100, trend: 'up' }
  });

  // Generated reports data
  const [reports, setReports] = useState([
    {
      id: 1,
      name: 'October Financial Report',
      type: 'financial',
      description: 'Comprehensive financial analysis',
      date: 'Oct 16, 2023',
      period: 'Oct 1 - Oct 15',
      size: '2.4 MB',
      status: 'ready',
      icon: 'file-pdf',
      iconColor: 'red'
    },
    {
      id: 2,
      name: 'Member Growth Analysis',
      type: 'membership',
      description: 'New member acquisition trends',
      date: 'Oct 15, 2023',
      period: 'Q3 2023',
      size: '1.8 MB',
      status: 'ready',
      icon: 'file-excel',
      iconColor: 'green'
    },
    {
      id: 3,
      name: 'Workout Attendance Report',
      type: 'workout',
      description: 'Class participation analysis',
      date: 'Oct 14, 2023',
      period: 'Sep 2023',
      size: '3.2 MB',
      status: 'ready',
      icon: 'file-pdf',
      iconColor: 'red'
    },
    {
      id: 4,
      name: 'Nutrition Compliance',
      type: 'nutrition',
      description: 'Diet plan adherence rates',
      date: 'Oct 13, 2023',
      period: 'Last 30 Days',
      size: '1.5 MB',
      status: 'ready',
      icon: 'file-word',
      iconColor: 'blue'
    },
    {
      id: 5,
      name: 'Annual Business Review',
      type: 'comprehensive',
      description: 'Year-end comprehensive analysis',
      date: 'In Progress',
      period: '2023 YTD',
      size: '-',
      status: 'processing',
      icon: null
    }
  ]);

  // Top performing classes data
  const [topClasses, setTopClasses] = useState([
    { name: 'HIIT Burn', icon: 'bolt', color: 'red', attendance: 92, revenue: 4250 },
    { name: 'Strength Training', icon: 'dumbbell', color: 'blue', attendance: 88, revenue: 3850 },
    { name: 'Yoga Flow', icon: 'spa', color: 'purple', attendance: 85, revenue: 3420 },
    { name: 'Spin Class', icon: 'bicycle', color: 'yellow', attendance: 90, revenue: 3150 }
  ]);

  // Key insights data
  const [insights, setInsights] = useState([
    {
      type: 'positive',
      icon: 'chart-line',
      title: 'Revenue Growth',
      description: 'Revenue increased by 12.5% compared to last month. Evening classes show highest ROI.'
    },
    {
      type: 'warning',
      icon: 'exclamation-triangle',
      title: 'Retention Alert',
      description: 'Member retention decreased by 2.3%. Consider implementing retention strategies.'
    },
    {
      type: 'info',
      icon: 'dumbbell',
      title: 'Peak Hours',
      description: '6-8 PM is the busiest time. Consider adding more evening classes.'
    },
    {
      type: 'positive',
      icon: 'user-plus',
      title: 'New Member Source',
      description: '45% of new members came from social media referrals this month.'
    }
  ]);

  // Quick reports data
  const [quickReports, setQuickReports] = useState([
    { name: 'Financial Summary', icon: 'dollar-sign' },
    { name: 'Member Analytics', icon: 'users' },
    { name: 'Workout Performance', icon: 'running' },
    { name: 'Nutrition Compliance', icon: 'apple-alt' }
  ]);

  // Chart data
  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    datasets: [
      {
        label: 'Revenue ($)',
        data: [18500, 19200, 21000, 20500, 22500, 23500, 24500, 23800, 25500, 26500],
        borderColor: '#00d9ff',
        backgroundColor: 'rgba(0, 217, 255, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      }
    ]
  };

  const membershipData = {
    labels: ['Basic', 'Premium', 'Elite', 'Family'],
    datasets: [
      {
        label: 'Current Members',
        data: [367, 412, 298, 177],
        backgroundColor: [
          'rgba(59, 130, 246, 0.7)',
          'rgba(16, 185, 129, 0.7)',
          'rgba(139, 92, 246, 0.7)',
          'rgba(245, 158, 11, 0.7)'
        ],
        borderColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'],
        borderWidth: 1
      }
    ]
  };

  const demographicsData = {
    labels: ['18-24', '25-34', '35-44', '45-54', '55+'],
    datasets: [
      {
        data: [15, 35, 25, 15, 10],
        backgroundColor: ['#00d9ff', '#00ff9d', '#b366ff', '#ff4d7d', '#ffcc00'],
        borderWidth: 0
      }
    ]
  };

  // Chart options
  const revenueOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#e5e5e5' } },
      tooltip: { backgroundColor: '#000000' }
    },
    scales: {
      x: { grid: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: '#9ca3af' } },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        ticks: { color: '#9ca3af', callback: (value) => '$' + value.toLocaleString() }
      }
    }
  };

  const membershipOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#e5e5e5' } },
      tooltip: { backgroundColor: '#000000' }
    },
    scales: {
      x: { grid: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: '#9ca3af' } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: '#9ca3af', beginAtZero: true } }
    }
  };

  const demographicsOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#e5e5e5', padding: 20 } },
      tooltip: { backgroundColor: '#000000' }
    }
  };



  // Fetch real data from database (simulated)
  useEffect(() => {
    const fetchRealData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/admin/users');
        const data = await response.json();

        if (data.success && data.data) {
          const users = data.data;
          const subscriptions = users.filter(u => u.user?.subscription?.status === 'active');
          
          let totalRevenue = 0;
          subscriptions.forEach(sub => {
            const price = parseFloat(sub.user.subscription.price?.replace('$', '') || 0);
            totalRevenue += price;
          });

          setMetrics(prev => ({
            ...prev,
            subscriptions: {
              value: subscriptions.length,
              change: 15,
              target: 100,
              trend: 'up'
            },
            revenue: {
              ...prev.revenue,
              value: totalRevenue > 0 ? totalRevenue : prev.revenue.value
            }
          }));

          setMembers(users.map(u => ({ id: u._id, name: u.user?.name || 'Unknown', email: u.user?.email })));
        }
      } catch (error) {
        console.error('Error fetching real data', error);
      }
    };

    fetchRealData();
    const interval = setInterval(fetchRealData, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleDateRangeChange = (value) => {
    setDateRange(value);
    setShowCustomDate(value === 'custom');
  };

  const handleApplyFilters = () => {
    const filters = [];
    if (dateRange !== '30') {
      filters.push({
        type: 'date',
        label: `Date: ${getDateRangeLabel(dateRange)}`,
        onRemove: () => {
          setDateRange('30');
          setShowCustomDate(false);
        }
      });
    }
    if (reportType !== 'all') {
      filters.push({
        type: 'report',
        label: `Type: ${reportType.charAt(0).toUpperCase() + reportType.slice(1)}`,
        onRemove: () => setReportType('all')
      });
    }
    setActiveFilters(filters);
    setTimeout(() => toast.success('Filters applied successfully!'), 500);
  };

  const handleClearFilters = () => {
    setDateRange('30');
    setReportType('all');
    setShowCustomDate(false);
    setActiveFilters([]);
    toast.success('All filters cleared!');
  };

  const handleGenerateReport = () => setShowGenerateModal(true);
  const handleExportAll = () => toast.success('Export prepared successfully! Check your downloads folder.');
  const handleScheduleReport = () => setShowScheduleModal(true);
  const handleUserProgress = () => setShowUserProgressModal(true);

  const handleMonthlyReportDownload = () => {
    toast.info('Generating monthly report PDF...');
    setTimeout(() => {
      const link = document.createElement('a');
      link.href = '#';
      link.download = `Monthly_Report_${new Date().toLocaleDateString()}.pdf`;
      link.click();
      toast.success('Monthly report downloaded successfully!');
    }, 1500);
  };

  const handleExportUserProgressPDF = (userId) => {
    toast.info(`Exporting progress for user ${userId} as PDF...`);
    setTimeout(() => {
      const link = document.createElement('a');
      link.href = '#';
      link.download = `User_Progress_${userId}_${new Date().toLocaleDateString()}.pdf`;
      link.click();
      toast.success('User progress PDF exported!');
    }, 1500);
  };

  const handleExportPDF = (reportId) => {
    toast.info(`Exporting report ${reportId} as PDF...`);
    setTimeout(() => {
      const link = document.createElement('a');
      link.href = '#';
      link.download = `Report_${reportId}.pdf`;
      link.click();
      toast.success('PDF exported successfully!');
    }, 1500);
  };

  const handleViewReport = (id) => toast.info(`Viewing report ${id}`);
  const handleDownloadReport = (id) => toast.info(`Downloading report ${id}`);

  const getDateRangeLabel = (value) => {
    switch (value) {
      case '7': return 'Last 7 Days';
      case '90': return 'Last 90 Days';
      case '365': return 'Last 12 Months';
      case 'custom': return 'Custom Range';
      default: return 'Last 30 Days';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ready': return { text: 'Ready', class: 'badge-positive' };
      case 'processing': return { text: 'Processing', class: 'badge-negative' };
      default: return { text: 'Ready', class: 'badge-positive' };
    }
  };

  const getTypeBadge = (type) => {
    switch (type) {
      case 'financial': return { text: 'Financial', class: 'badge-positive' };
      case 'membership': return { text: 'Membership', class: 'badge-neutral' };
      case 'workout': return { text: 'Workout', class: 'badge-neutral' };
      case 'nutrition': return { text: 'Nutrition', class: 'badge-neutral' };
      default: return { text: type, class: 'badge-neutral' };
    }
  };

  const getTrendIndicator = (trend) => {
    switch (trend) {
      case 'up': return { icon: 'arrow-up', class: 'trend-up' };
      case 'down': return { icon: 'arrow-down', class: 'trend-down' };
      default: return { icon: 'minus', class: 'trend-neutral' };
    }
  };

  const showNotification = (message, type) => {
    console.log(`${type.toUpperCase()}: ${message}`);
  };

  const filteredReports = reports.filter(
    (report) =>
      report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`fittrack-reports ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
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
      
      <SharedNavbar />
      <div className="main-layout">
        <AdminSidebar isOpen={sidebarOpen} />

        <main className="main-content" style={{ marginLeft: sidebarOpen ? '188px' : '0', transition: 'margin-left 0.3s ease' }}>
          {/* Top Bar */}
          <header className="top-bar">
            <div className="top-bar-left">
              <div className="search-box">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  placeholder="Search reports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="top-bar-right">
              <button className="theme-toggle" onClick={toggleTheme}>
                <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
              </button>
              <button className="btn btn-primary" onClick={handleMonthlyReportDownload}>
                <i className="fas fa-calendar-alt"></i> Monthly Report
              </button>
              <button className="btn btn-success" onClick={handleUserProgress}>
                <i className="fas fa-user-chart"></i> User Progress
              </button>
              <button className="btn btn-primary" onClick={handleGenerateReport}>
                <i className="fas fa-plus-circle"></i> Generate Report
              </button>
              <button className="btn btn-success" onClick={handleExportAll}>
                <i className="fas fa-file-export"></i> Export All
              </button>
              <div className="divider"></div>
              <div className="user-menu">
                <div className="user-avatar" style={{ background: '#ef4444' }}>
                  <i className="fas fa-user"></i>
                </div>
                <span className="user-name">Fit Admin</span>
                <i className="fas fa-chevron-down"></i>
              </div>
            </div>
          </header>

          {/* Reports Content */}
          <div className="reports-content">
            {/* Page Header */}
            <div className="reports-header">
              <div className="header-top">
                <div>
                  <h2>Reports & Analytics</h2>
                  <p>Comprehensive insights and analytics for your fitness business</p>
                </div>
                <div className="header-stats">
                  <div className="stat-item">
                    <p>Reports Generated</p>
                    <p className="accent-green">48</p>
                  </div>
                  <div className="stat-item">
                    <p>Last Generated</p>
                    <p className="accent-blue">Today</p>
                  </div>
                </div>
              </div>

              {/* Filters Section */}
              <div className="filters-section">
                <div className="filters-left">
                  <div className="filter-group">
                    <label>Date Range</label>
                    <select className="black-bg" value={dateRange} onChange={(e) => handleDateRangeChange(e.target.value)}>
                      <option value="7">Last 7 Days</option>
                      <option value="30">Last 30 Days</option>
                      <option value="90">Last 90 Days</option>
                      <option value="365">Last 12 Months</option>
                      <option value="custom">Custom Range</option>
                    </select>
                  </div>

                  {showCustomDate && (
                    <div className="custom-date-range">
                      <div className="filter-group">
                        <label>From</label>
                        <input type="date" className="black-bg" />
                      </div>
                      <div className="filter-group">
                        <label>To</label>
                        <input type="date" className="black-bg" />
                      </div>
                    </div>
                  )}

                  <div className="filter-group">
                    <label>Report Type</label>
                    <select className="black-bg" value={reportType} onChange={(e) => setReportType(e.target.value)}>
                      <option value="all">All Reports</option>
                      <option value="financial">Financial</option>
                      <option value="membership">Membership</option>
                      <option value="workout">Workout</option>
                      <option value="nutrition">Nutrition</option>
                    </select>
                  </div>
                </div>

                <div className="filters-right">
                  <button className="btn" onClick={handleApplyFilters} style={{ background: '#ef4444', color: 'white', border: 'none', cursor: 'pointer', transition: 'all 0.2s', padding: '0.625rem 1.25rem', borderRadius: '0.75rem', fontWeight: '500', fontSize: '0.875rem' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                    Apply Filters
                  </button>
                  <button className="btn btn-outline" onClick={handleClearFilters}>
                    Clear All
                  </button>
                </div>
              </div>

              {/* Active Filters */}
              {activeFilters.length > 0 && (
                <div className="active-filters">
                  <span>Active Filters:</span>
                  <div className="filter-chips">
                    {activeFilters.map((filter, index) => (
                      <div key={index} className="filter-chip black-bg">
                        <span>{filter.label}</span>
                        <button onClick={filter.onRemove}>
                          <i className="fas fa-times"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Key Performance Indicators - Pure Black Cards */}
            <div className="kpi-section">
              <h3>Key Performance Indicators</h3>
              <div className="kpi-grid">
                {/* Revenue Metric */}
                <div className="kpi-card black-card">
                  <div className="kpi-header">
                    <div>
                      <p className="kpi-label">Total Revenue</p>
                      <h3 className="kpi-value">${metrics.revenue.value.toLocaleString()}</h3>
                    </div>
                    <div className={`trend-indicator ${getTrendIndicator(metrics.revenue.trend).class}`}>
                      <i className={`fas fa-${getTrendIndicator(metrics.revenue.trend).icon}`}></i>
                      {metrics.revenue.change}%
                    </div>
                  </div>
                  <p className="kpi-subtext">vs. previous period</p>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${metrics.revenue.target}%` }}></div>
                  </div>
                  <span className="progress-label">{metrics.revenue.target}% of target</span>
                </div>

                {/* Subscriptions Metric */}
                <div className="kpi-card black-card">
                  <div className="kpi-header">
                    <div>
                      <p className="kpi-label">Active Subscriptions</p>
                      <h3 className="kpi-value">{metrics.subscriptions.value}</h3>
                    </div>
                    <div className={`trend-indicator ${getTrendIndicator(metrics.subscriptions.trend).class}`}>
                      <i className={`fas fa-${getTrendIndicator(metrics.subscriptions.trend).icon}`}></i>
                      {metrics.subscriptions.change}%
                    </div>
                  </div>
                  <p className="kpi-subtext">subscription plans active</p>
                  <div className="progress-bar">
                    <div className="progress-fill blue" style={{ width: `${metrics.subscriptions.value}%` }}></div>
                  </div>
                  <span className="progress-label">{metrics.subscriptions.value} subscribers</span>
                </div>

                {/* New Members Metric */}
                <div className="kpi-card black-card">
                  <div className="kpi-header">
                    <div>
                      <p className="kpi-label">New Members</p>
                      <h3 className="kpi-value">{metrics.newMembers.value}</h3>
                    </div>
                    <div className={`trend-indicator ${getTrendIndicator(metrics.newMembers.trend).class}`}>
                      <i className={`fas fa-${getTrendIndicator(metrics.newMembers.trend).icon}`}></i>
                      {metrics.newMembers.change}%
                    </div>
                  </div>
                  <p className="kpi-subtext">joined this period</p>
                  <div className="progress-bar">
                    <div className="progress-fill blue" style={{ width: `${metrics.newMembers.target}%` }}></div>
                  </div>
                  <span className="progress-label">{metrics.newMembers.target}% growth</span>
                </div>

                {/* Workout Attendance */}
                <div className="kpi-card black-card">
                  <div className="kpi-header">
                    <div>
                      <p className="kpi-label">Workout Attendance</p>
                      <h3 className="kpi-value">{metrics.attendance.value}%</h3>
                    </div>
                    <div className={`trend-indicator ${getTrendIndicator(metrics.attendance.trend).class}`}>
                      <i className={`fas fa-${getTrendIndicator(metrics.attendance.trend).icon}`}></i>
                      {metrics.attendance.change}%
                    </div>
                  </div>
                  <p className="kpi-subtext">average class attendance</p>
                  <div className="progress-bar">
                    <div className="progress-fill purple" style={{ width: `${metrics.attendance.value}%` }}></div>
                  </div>
                  <span className="progress-label">
                    {metrics.attendance.value - metrics.attendance.target}% above target
                  </span>
                </div>

                {/* Member Retention */}
                <div className="kpi-card black-card">
                  <div className="kpi-header">
                    <div>
                      <p className="kpi-label">Member Retention</p>
                      <h3 className="kpi-value">{metrics.retention.value}%</h3>
                    </div>
                    <div className={`trend-indicator ${getTrendIndicator(metrics.retention.trend).class}`}>
                      <i className={`fas fa-${getTrendIndicator(metrics.retention.trend).icon}`}></i>
                      {metrics.retention.change}%
                    </div>
                  </div>
                  <p className="kpi-subtext">members retained this period</p>
                  <div className="progress-bar">
                    <div className="progress-fill yellow" style={{ width: `${metrics.retention.value}%` }}></div>
                  </div>
                  <span className="progress-label">
                    {metrics.retention.target - metrics.retention.value}% below target
                  </span>
                </div>
              </div>
            </div>

            {/* Main Reports Area */}
            <div className="reports-main">
              <div className="reports-charts">
                {/* Revenue Chart - Pure Black Card */}
                <div className="chart-card black-card">
                  <div className="chart-header">
                    <h4>Revenue Trend</h4>
                    <div className="chart-actions">
                      <select className="black-bg">
                        <option>Monthly</option>
                        <option>Weekly</option>
                        <option>Daily</option>
                      </select>
                      <button className="btn btn-outline">
                        <i className="fas fa-download"></i> Export
                      </button>
                    </div>
                  </div>
                  <div className="chart-container">
                    <Line data={revenueData} options={revenueOptions} />
                  </div>
                </div>

                {/* Membership Chart - Pure Black Card */}
                <div className="chart-card black-card">
                  <div className="chart-header">
                    <h4>Membership Growth</h4>
                    <div className="chart-actions">
                      <select className="black-bg">
                        <option>By Plan Type</option>
                        <option>By Age Group</option>
                        <option>By Gender</option>
                      </select>
                    </div>
                  </div>
                  <div className="chart-container">
                    <Bar data={membershipData} options={membershipOptions} />
                  </div>
                </div>
              </div>

              <div className="reports-sidebar">
                {/* Key Insights - Pure Black Card */}
                <div className="insights-card black-card">
                  <h4>Key Insights</h4>
                  <div className="insights-list">
                    {insights.map((insight, index) => (
                      <div key={index} className={`insight-item ${insight.type} black-bg`}>
                        <div className="insight-icon">
                          <i className={`fas fa-${insight.icon}`}></i>
                        </div>
                        <div>
                          <p className="insight-title">{insight.title}</p>
                          <p className="insight-description">{insight.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Reports - Pure Black Card */}
                <div className="quick-reports-card black-card">
                  <h4>Quick Reports</h4>
                  <div className="quick-reports-list">
                    {quickReports.map((report, index) => (
                      <button key={index} className="quick-report-btn black-bg">
                        <div className="report-info">
                          <i className={`fas fa-${report.icon}`}></i>
                          <span>{report.name}</span>
                        </div>
                        <i className="fas fa-chevron-right"></i>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Generated Reports Table - Pure Black Card */}
            <div className="reports-table-section">
              <div className="table-card black-card">
                <div className="table-header">
                  <h4>Generated Reports</h4>
                  <div className="table-actions">
                    <button className="btn btn-outline">
                      <i className="fas fa-sync-alt"></i> Refresh
                    </button>
                    <button className="btn" onClick={handleScheduleReport} style={{ background: '#ef4444', color: 'white', border: 'none', cursor: 'pointer', transition: 'all 0.2s', padding: '0.625rem 1.25rem', borderRadius: '0.75rem', fontWeight: '500', fontSize: '0.875rem' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                      <i className="fas fa-clock"></i> Schedule Report
                    </button>
                  </div>
                </div>

                <div className="table-container">
                  <table className="reports-table">
                    <thead>
                      <tr>
                        <th>Report Name</th>
                        <th>Type</th>
                        <th>Generated On</th>
                        <th>Period</th>
                        <th>Size</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredReports.map((report) => (
                        <tr key={report.id}>
                          <td>
                            <div className="report-info-cell">
                              {report.icon ? (
                                <i className={`fas fa-${report.icon} text-${report.iconColor}`}></i>
                              ) : (
                                <div className="loading-spinner"></div>
                              )}
                              <div>
                                <p className="report-name">{report.name}</p>
                                <p className="report-description">{report.description}</p>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className={`metric-badge ${getTypeBadge(report.type).class}`}>
                              {getTypeBadge(report.type).text}
                            </span>
                          </td>
                          <td>{report.date}</td>
                          <td>{report.period}</td>
                          <td>{report.size}</td>
                          <td>
                            <span className={`metric-badge ${getStatusBadge(report.status).class}`}>
                              {getStatusBadge(report.status).text}
                            </span>
                          </td>
                          <td>
                            <div className="action-buttons">
                              <button className="action-btn view black-bg" onClick={() => handleViewReport(report.id)}>
                                <i className="fas fa-eye"></i>
                              </button>
                              <button className="action-btn download black-bg" onClick={() => handleDownloadReport(report.id)}>
                                <i className="fas fa-download"></i>
                              </button>
                              <button className="action-btn pdf black-bg" onClick={() => handleExportPDF(report.id)}>
                                <i className="fas fa-file-pdf"></i>
                              </button>
                              <button className="action-btn share black-bg">
                                <i className="fas fa-share-alt"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="table-footer">
                  <div className="footer-info">Showing {filteredReports.length} of {reports.length} reports</div>
                  <div className="pagination">
                    <button className="pagination-btn black-bg">Previous</button>
                    <button className="pagination-btn active">1</button>
                    <button className="pagination-btn black-bg">2</button>
                    <button className="pagination-btn black-bg">3</button>
                    <span>...</span>
                    <button className="pagination-btn black-bg">10</button>
                    <button className="pagination-btn black-bg">Next</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Analytics */}
            <div className="advanced-analytics">
              {/* Top Performing Classes - Pure Black Card */}
              <div className="analytics-card black-card">
                <h4>Top Performing Classes</h4>
                <div className="classes-list">
                  {topClasses.map((cls, index) => (
                    <div key={index} className="class-item black-bg">
                      <div className="class-info">
                        <div className={`class-icon bg-${cls.color}`}>
                          <i className={`fas fa-${cls.icon}`}></i>
                        </div>
                        <div>
                          <p className="class-name">{cls.name}</p>
                          <p className="class-stats">Average attendance: {cls.attendance}%</p>
                        </div>
                      </div>
                      <div className="class-revenue">
                        <div className="revenue-amount">${cls.revenue.toLocaleString()}</div>
                        <div className="revenue-label">Monthly revenue</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Demographic Analysis - Pure Black Card */}
              <div className="analytics-card black-card">
                <h4>Member Demographics</h4>
                <div className="demographics-chart">
                  <Doughnut data={demographicsData} options={demographicsOptions} />
                </div>
                <div className="demographics-stats">
                  <div className="stat-item">
                    <div className="stat-value">58%</div>
                    <div className="stat-label">Female</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-value">42%</div>
                    <div className="stat-label">Male</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* User Progress Modal - Pure Black */}
      {showUserProgressModal && (
        <div className="modal-overlay" onClick={() => setShowUserProgressModal(false)}>
          <div className="modal-content black-card large-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>User Progress Report</h3>
              <button className="modal-close" onClick={() => setShowUserProgressModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label>Select Member</label>
                <select
                  className="black-bg"
                  onChange={(e) => {
                    const user = members.find(m => m.id === e.target.value);
                    setSelectedUser(user);
                  }}
                  defaultValue=""
                >
                  <option value="" disabled>Choose a member</option>
                  {members.map(member => (
                    <option key={member.id} value={member.id}>
                      {member.name} ({member.email})
                    </option>
                  ))}
                </select>
              </div>

              {selectedUser && (
                <div className="user-progress-details">
                  <h4>Progress Overview for {selectedUser.name}</h4>
                  <div className="progress-stats">
                    <div className="stat-card black-bg">
                      <p>Workouts Completed</p>
                      <p className="stat-value">24</p>
                    </div>
                    <div className="stat-card black-bg">
                      <p>Avg. Attendance</p>
                      <p className="stat-value">85%</p>
                    </div>
                    <div className="stat-card black-bg">
                      <p>Goal Achievement</p>
                      <p className="stat-value">70%</p>
                    </div>
                  </div>
                  <div className="chart-placeholder black-bg" style={{ height: '200px', borderRadius: '8px', marginTop: '1rem' }}>
                    <p style={{ textAlign: 'center', lineHeight: '200px', color: '#aaa' }}>Progress Chart (Placeholder)</p>
                  </div>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleExportUserProgressPDF(selectedUser.id)}
                    style={{ marginTop: '1rem' }}
                  >
                    <i className="fas fa-file-pdf"></i> Export as PDF
                  </button>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-outline black-card" onClick={() => setShowUserProgressModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Generate Report Modal - Pure Black */}
      {showGenerateModal && (
        <div className="modal-overlay" onClick={() => setShowGenerateModal(false)}>
          <div className="modal-content black-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Generate New Report</h3>
              <button className="modal-close" onClick={() => setShowGenerateModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <form className="modal-form">
              <div className="form-group">
                <label>Report Name</label>
                <input type="text" className="black-bg" placeholder="e.g., Monthly Business Review" required />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Report Type</label>
                  <select className="black-bg" required defaultValue="">
                    <option value="" disabled>Select Report Type</option>
                    <option value="financial">Financial Report</option>
                    <option value="membership">Membership Report</option>
                    <option value="workout">Workout Report</option>
                    <option value="nutrition">Nutrition Report</option>
                    <option value="comprehensive">Comprehensive Report</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Format</label>
                  <select className="black-bg" required defaultValue="">
                    <option value="" disabled>Select Format</option>
                    <option value="pdf">PDF</option>
                    <option value="excel">Excel</option>
                    <option value="csv">CSV</option>
                    <option value="html">HTML</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Start Date</label>
                  <input type="date" className="black-bg" required />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input type="date" className="black-bg" required />
                </div>
              </div>

              <div className="form-group">
                <label>Include Sections</label>
                <div className="checkbox-group">
                  <label className="checkbox"><input type="checkbox" defaultChecked /> <span>Executive Summary</span></label>
                  <label className="checkbox"><input type="checkbox" defaultChecked /> <span>Financial Metrics</span></label>
                  <label className="checkbox"><input type="checkbox" defaultChecked /> <span>Member Analytics</span></label>
                  <label className="checkbox"><input type="checkbox" /> <span>Workout Performance</span></label>
                  <label className="checkbox"><input type="checkbox" /> <span>Nutrition Analysis</span></label>
                  <label className="checkbox"><input type="checkbox" defaultChecked /> <span>Recommendations</span></label>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline black-card" onClick={() => setShowGenerateModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <i className="fas fa-magic"></i> Generate Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Schedule Report Modal - Pure Black */}
      {showScheduleModal && (
        <div className="modal-overlay" onClick={() => setShowScheduleModal(false)}>
          <div className="modal-content black-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Schedule Automated Report</h3>
              <button className="modal-close" onClick={() => setShowScheduleModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <form className="modal-form">
              <div className="form-group">
                <label>Report Name</label>
                <input type="text" className="black-bg" placeholder="e.g., Weekly Performance Report" required />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Frequency</label>
                  <select className="black-bg" required defaultValue="">
                    <option value="" disabled>Select Frequency</option>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Day/Date</label>
                  <select className="black-bg" required defaultValue="">
                    <option value="" disabled>Select Day/Date</option>
                    <option value="monday">Monday</option>
                    <option value="tuesday">Tuesday</option>
                    <option value="wednesday">Wednesday</option>
                    <option value="thursday">Thursday</option>
                    <option value="friday">Friday</option>
                    <option value="1">1st of Month</option>
                    <option value="15">15th of Month</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Time</label>
                  <input type="time" className="black-bg" defaultValue="09:00" />
                </div>
                <div className="form-group">
                  <label>Format</label>
                  <select className="black-bg" required defaultValue="">
                    <option value="" disabled>Select Format</option>
                    <option value="pdf">PDF</option>
                    <option value="excel">Excel</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Recipients</label>
                <textarea className="black-bg" placeholder="Enter email addresses (one per line)" rows={4}></textarea>
                <p className="helper-text">Leave empty to only save in system</p>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline black-card" onClick={() => setShowScheduleModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <i className="fas fa-calendar-plus"></i> Schedule Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Styles */}
      <style jsx>{`
        .fittrack-reports {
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
        }

        .black-bg {
          background: #000000 !important;
          border: 1px solid #1f2937;
          color: #f3f4f6;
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

        .btn-success {
          background: #10b981;
          color: white;
        }

        .btn-success:hover {
          background: #059669;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
        }

        .btn-outline {
          background: #000000;
          border: 1px solid #1f2937;
          color: #f3f4f6;
        }

        .btn-outline:hover {
          background: #1f2937;
        }

        .divider {
          width: 1px;
          height: 24px;
          background: #1f2937;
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

        /* Reports Content */
        .reports-content {
          padding: 2rem;
        }

        .reports-header {
          margin-bottom: 2rem;
        }

        .header-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .header-top h2 {
          margin: 0;
          font-size: 1.875rem;
          font-weight: 600;
        }

        .header-top p {
          margin: 0.25rem 0 0;
          color: #9ca3af;
        }

        .header-stats {
          display: flex;
          gap: 2rem;
        }

        .stat-item {
          text-align: right;
        }

        .stat-item p:first-child {
          font-size: 0.875rem;
          color: #9ca3af;
          margin: 0;
        }

        .stat-item p:last-child {
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0;
        }

        .accent-green {
          color: #10b981;
        }

        .accent-blue {
          color: #3b82f6;
        }

        .filters-section {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 1.5rem;
          margin-bottom: 1rem;
        }

        .filters-left {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          gap: 1rem;
          flex: 1;
        }

        .filter-group {
          min-width: 200px;
        }

        .filter-group label {
          display: block;
          font-size: 0.75rem;
          color: #9ca3af;
          margin-bottom: 0.25rem;
        }

        .filter-group select,
        .filter-group input {
          width: 100%;
          padding: 0.5rem;
          border-radius: 0.5rem;
          border: 1px solid #1f2937;
          background: #000000;
          color: #f3f4f6;
          font-size: 0.875rem;
          outline: none;
        }

        .filter-group select:focus,
        .filter-group input:focus {
          border-color: #3b82f6;
        }

        .custom-date-range {
          display: flex;
          gap: 1rem;
        }

        .filters-right {
          display: flex;
          gap: 0.75rem;
        }

        .active-filters {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-top: 1rem;
        }

        .filter-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .filter-chip {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.25rem 0.75rem;
          border-radius: 2rem;
          background: #000000;
          border: 1px solid #1f2937;
          font-size: 0.75rem;
        }

        .filter-chip button {
          background: none;
          border: none;
          color: #9ca3af;
          cursor: pointer;
          padding: 0.125rem;
        }

        .filter-chip button:hover {
          color: #f3f4f6;
        }

        /* KPI Section */
        .kpi-section {
          margin-bottom: 2rem;
        }

        .kpi-section h3 {
          margin: 0 0 1rem 0;
          font-size: 1rem;
          font-weight: 500;
        }

        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .kpi-card {
          border-radius: 1rem;
          padding: 1.5rem;
        }

        .kpi-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.5rem;
        }

        .kpi-label {
          font-size: 0.75rem;
          color: #9ca3af;
          margin: 0 0 0.25rem;
        }

        .kpi-value {
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0;
        }

        .trend-indicator {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.25rem 0.5rem;
          border-radius: 1rem;
          font-size: 0.75rem;
        }

        .trend-up {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
        }

        .trend-down {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .trend-neutral {
          background: rgba(156, 163, 175, 0.2);
          color: #9ca3af;
        }

        .kpi-subtext {
          font-size: 0.75rem;
          color: #9ca3af;
          margin: 0 0 1rem;
        }

        .progress-bar {
          height: 6px;
          background: #1f2937;
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          background: #3b82f6;
          border-radius: 3px;
        }

        .progress-fill.blue {
          background: #3b82f6;
        }

        .progress-fill.purple {
          background: #8b5cf6;
        }

        .progress-fill.yellow {
          background: #f59e0b;
        }

        .progress-label {
          font-size: 0.75rem;
          color: #9ca3af;
        }

        /* Reports Main */
        .reports-main {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .reports-charts {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .chart-card {
          border-radius: 1rem;
          padding: 1.5rem;
        }

        .chart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .chart-header h4 {
          margin: 0;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .chart-actions {
          display: flex;
          gap: 0.75rem;
        }

        .chart-actions select {
          padding: 0.25rem 0.5rem;
          border-radius: 0.375rem;
          border: 1px solid #1f2937;
          background: #000000;
          color: #f3f4f6;
          font-size: 0.75rem;
          outline: none;
        }

        .chart-container {
          height: 250px;
          position: relative;
        }

        /* Insights Card */
        .insights-card,
        .quick-reports-card {
          border-radius: 1rem;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .insights-card h4,
        .quick-reports-card h4 {
          margin: 0 0 1rem;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .insights-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .insight-item {
          display: flex;
          gap: 0.75rem;
          padding: 0.75rem;
          border-radius: 0.5rem;
          background: #000000;
          border: 1px solid #1f2937;
        }

        .insight-item.positive {
          border-left: 3px solid #10b981;
        }

        .insight-item.warning {
          border-left: 3px solid #f59e0b;
        }

        .insight-item.info {
          border-left: 3px solid #3b82f6;
        }

        .insight-icon {
          width: 32px;
          height: 32px;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #1f2937;
          color: #3b82f6;
        }

        .insight-title {
          margin: 0 0 0.25rem;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .insight-description {
          margin: 0;
          font-size: 0.625rem;
          color: #9ca3af;
        }

        .quick-reports-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .quick-report-btn {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          padding: 0.75rem;
          border-radius: 0.5rem;
          background: #000000;
          border: 1px solid #1f2937;
          color: #f3f4f6;
          cursor: pointer;
          transition: all 0.2s;
        }

        .quick-report-btn:hover {
          border-color: #3b82f6;
        }

        .report-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .report-info i {
          width: 20px;
          color: #3b82f6;
        }

        .report-info span {
          font-size: 0.875rem;
        }

        /* Reports Table */
        .reports-table-section {
          margin-bottom: 2rem;
        }

        .table-card {
          border-radius: 1rem;
          padding: 1.5rem;
        }

        .table-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .table-header h4 {
          margin: 0;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .table-actions {
          display: flex;
          gap: 0.75rem;
        }

        .table-container {
          overflow-x: auto;
        }

        .reports-table {
          width: 100%;
          border-collapse: collapse;
        }

        .reports-table th {
          text-align: left;
          padding: 0.75rem;
          font-size: 0.75rem;
          font-weight: 500;
          color: #9ca3af;
          border-bottom: 1px solid #1f2937;
        }

        .reports-table td {
          padding: 0.75rem;
          border-bottom: 1px solid #1f2937;
          font-size: 0.875rem;
        }

        .report-info-cell {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .report-info-cell i {
          width: 24px;
          text-align: center;
        }

        .text-red {
          color: #ef4444;
        }

        .text-green {
          color: #10b981;
        }

        .text-blue {
          color: #3b82f6;
        }

        .report-name {
          margin: 0 0 0.25rem;
          font-size: 0.875rem;
        }

        .report-description {
          margin: 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .metric-badge {
          padding: 0.25rem 0.5rem;
          border-radius: 1rem;
          font-size: 0.625rem;
        }

        .badge-positive {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
        }

        .badge-negative {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .badge-neutral {
          background: #1f2937;
          color: #9ca3af;
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          width: 30px;
          height: 30px;
          border-radius: 0.375rem;
          background: #000000;
          border: 1px solid #1f2937;
          color: #9ca3af;
          cursor: pointer;
          transition: all 0.2s;
        }

        .action-btn:hover {
          border-color: #3b82f6;
          color: #3b82f6;
        }

        .action-btn.view:hover {
          border-color: #3b82f6;
          color: #3b82f6;
        }

        .action-btn.download:hover {
          border-color: #10b981;
          color: #10b981;
        }

        .action-btn.pdf:hover {
          border-color: #ef4444;
          color: #ef4444;
        }

        .action-btn.share:hover {
          border-color: #8b5cf6;
          color: #8b5cf6;
        }

        .table-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 1.5rem;
        }

        .footer-info {
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .pagination {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .pagination-btn {
          padding: 0.375rem 0.75rem;
          border-radius: 0.375rem;
          background: #000000;
          border: 1px solid #1f2937;
          color: #f3f4f6;
          cursor: pointer;
          font-size: 0.75rem;
          transition: all 0.2s;
        }

        .pagination-btn:hover {
          border-color: #3b82f6;
        }

        .pagination-btn.active {
          background: #3b82f6;
          border-color: #3b82f6;
        }

        /* Advanced Analytics */
        .advanced-analytics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .analytics-card {
          border-radius: 1rem;
          padding: 1.5rem;
        }

        .analytics-card h4 {
          margin: 0 0 1rem;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .classes-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .class-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          border-radius: 0.5rem;
          background: #000000;
          border: 1px solid #1f2937;
        }

        .class-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .class-icon {
          width: 40px;
          height: 40px;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .class-icon.bg-red {
          background: #ef4444;
        }

        .class-icon.bg-blue {
          background: #3b82f6;
        }

        .class-icon.bg-purple {
          background: #8b5cf6;
        }

        .class-icon.bg-yellow {
          background: #f59e0b;
        }

        .class-name {
          margin: 0 0 0.25rem;
          font-size: 0.875rem;
        }

        .class-stats {
          margin: 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .class-revenue {
          text-align: right;
        }

        .revenue-amount {
          font-size: 0.875rem;
          font-weight: 600;
        }

        .revenue-label {
          font-size: 0.625rem;
          color: #9ca3af;
        }

        .demographics-chart {
          height: 200px;
          margin-bottom: 1rem;
        }

        .demographics-stats {
          display: flex;
          justify-content: center;
          gap: 2rem;
        }

        .demographics-stats .stat-item {
          text-align: center;
        }

        .stat-value {
          font-size: 1.125rem;
          font-weight: 600;
        }

        .stat-label {
          font-size: 0.75rem;
          color: #9ca3af;
        }

        /* Modal Styles */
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

        .modal-content.large-modal {
          max-width: 800px;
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

        .modal-body {
          padding: 1.5rem;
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
          background: #000000;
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

        .checkbox-group {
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

        .helper-text {
          margin: 0.25rem 0 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid #1f2937;
        }

        /* User Progress */
        .user-progress-details h4 {
          margin: 0 0 1rem;
          font-size: 1rem;
        }

        .progress-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .stat-card {
          padding: 1rem;
          border-radius: 0.5rem;
          background: #000000;
          border: 1px solid #1f2937;
          text-align: center;
        }

        .stat-card p:first-child {
          margin: 0 0 0.5rem;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .stat-card .stat-value {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 600;
        }

        .chart-placeholder {
          background: #000000;
          border: 1px solid #1f2937;
        }

        /* Responsive */
        @media (max-width: 1200px) {
          .kpi-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .reports-main {
            grid-template-columns: 1fr;
          }

          .advanced-analytics {
            grid-template-columns: 1fr;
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

          .top-bar-right {
            flex-wrap: wrap;
            justify-content: center;
          }

          .kpi-grid {
            grid-template-columns: 1fr;
          }

          .filters-section {
            flex-direction: column;
            align-items: stretch;
          }

          .filters-left {
            flex-direction: column;
          }

          .custom-date-range {
            flex-direction: column;
          }

          .pagination {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
};

export default FitTrackReports;