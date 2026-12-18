import React, { useState, useEffect, useRef } from 'react';
import AdminSidebar from './AdminSidebar';
import SharedNavbar from '../Components/SharedNavbar';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const FitTrackSettings = ({ sidebarOpen = true }) => {
  const [activeSection, setActiveSection] = useState('general');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [modalConfig, setModalConfig] = useState({ title: '', message: '', onConfirm: null });
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const saveBtnRef = useRef(null);
  const logoInputRef = useRef(null);
  const userAvatarInputRef = useRef(null);
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [staffForm, setStaffForm] = useState({ name: '', email: '', password: '', role: 'admin', status: '' });
  const [staffSearch, setStaffSearch] = useState('');
  const [userAvatar, setUserAvatar] = useState(null);
  const [userName, setUserName] = useState('Fit Admin');

  // Settings data
  const [settings, setSettings] = useState({
    general: {
      gymName: 'FitTrack Pro Gym',
      contactEmail: 'contact@fittrack.com',
      phoneNumber: '+1 (555) 123-4567',
      website: 'https://fittrack.com',
      address: '123 Fitness Street, Health City, HC 12345',
      timeZone: 'America/New_York',
      dateFormat: 'MM/DD/YYYY',
      measurementSystem: 'imperial',
      maintenanceMode: false,
      operatingHours: {
        weekday: '6:00 AM - 10:00 PM',
        saturday: '7:00 AM - 8:00 PM',
        sunday: '8:00 AM - 6:00 PM'
      }
    },
    appearance: {
      theme: 'dark',
      primaryColor: '#00d9ff',
      secondaryColor: '#00ff9d',
      animationsEnabled: true,
      welcomeMessage: true,
      defaultDashboard: 'Analytics Dashboard'
    },
    notifications: {
      emailNewMembers: true,
      emailRenewals: true,
      emailBookings: true,
      emailSystemAlerts: true,
      inAppUpdates: true,
      inAppSound: false,
      notificationSound: 'Default',
      smsReminders: false,
      smsPromotions: false,
      smsSenderId: 'FitTrack'
    },
    staffMembers: [
      {
        id: 1,
        name: 'Fit Admin',
        email: 'admin@fittrack.com',
        role: 'Super Admin',
        lastActive: 'Just now',
        status: 'Active',
        initials: 'FA'
      },
      {
        id: 2,
        name: 'Lisa Trainer',
        email: 'lisa@fittrack.com',
        role: 'Trainer',
        lastActive: '2 hours ago',
        status: 'Active',
        initials: 'LT'
      },
      {
        id: 3,
        name: 'Mark Reception',
        email: 'mark@fittrack.com',
        role: 'Reception',
        lastActive: 'Yesterday',
        status: 'Active',
        initials: 'MR'
      }
    ],
    permissions: {
      memberManagement: 'Super Admin Only',
      financialReports: 'Super Admin Only',
      classScheduling: 'Admin & Trainers',
      systemSettings: 'Super Admin Only',
      viewPersonalInfo: true,
      viewHealthMetrics: false,
      exportMemberData: false,
      require2FAAdmin: true,
      require2FATrainers: false
    },
    integrations: {
      stripe: true,
      mailchimp: true,
      googleCalendar: false,
      fitbit: true,
      appleHealth: false,
      webhookUrl: '',
      webhookSecret: ''
    },
    billing: {
      plan: 'Professional',
      nextBilling: 'Nov 16, 2023',
      cardType: 'Visa',
      cardLastFour: '4242',
      cardExpiry: '12/2025'
    },
    security: {
      minPasswordLength: 12,
      requireSpecialChars: true,
      passwordExpiration: 'Never',
      failedLoginAttempts: 5,
      sessionTimeout: '30 minutes',
      ipWhitelist: false,
      auditLogin: true,
      auditDataChanges: true,
      auditFinancial: true
    },
    backup: {
      autoBackup: true,
      backupFrequency: 'Weekly',
      retentionPeriod: '30 days',
      storageUsed: 245,
      storageTotal: 5120,
      recentBackups: [
        { date: 'Oct 16, 2023', size: '245 MB', time: '2 hours ago' },
        { date: 'Oct 9, 2023', size: '240 MB', time: '1 week ago' },
        { date: 'Oct 2, 2023', size: '238 MB', time: '2 weeks ago' }
      ]
    },
    api: {
      enabled: true,
      rateLimit: 120,
      keys: [],
      baseUrl: 'https://api.fittrack.com/v1'
    }
  });

  // Navigation items
  const navItems = [
    { id: 'general', label: 'General Settings', icon: 'cog' },
    { id: 'appearance', label: 'Appearance', icon: 'palette' },
    { id: 'notifications', label: 'Notifications', icon: 'bell' },
    { id: 'users', label: 'User Management', icon: 'users-cog' },
    { id: 'permissions', label: 'Permissions', icon: 'shield-alt' },
    { id: 'integrations', label: 'Integrations', icon: 'plug' },
    { id: 'billing', label: 'Billing', icon: 'credit-card' },
    { id: 'security', label: 'Security', icon: 'lock' },
    { id: 'backup', label: 'Backup & Restore', icon: 'database' },
    { id: 'api', label: 'API', icon: 'code' },
    { id: 'danger', label: 'Danger Zone', icon: 'exclamation-triangle', danger: true }
  ];

  // Color themes
  const colorThemes = [
    { id: 'dark', label: 'Dark', colorClass: 'bg-black' },
    { id: 'light', label: 'Light', colorClass: 'bg-white' },
    { id: 'blue-dark', label: 'Blue Dark', colorClass: 'bg-gradient-to-r from-blue-900 to-gray-900' }
  ];

  // Billing plans
  const billingPlans = [
    { name: 'Basic', price: 49, members: 100, button: 'Downgrade' },
    { name: 'Professional', price: 99, members: 500, button: 'Current Plan', current: true },
    { name: 'Enterprise', price: 199, members: 'Unlimited', button: 'Upgrade' }
  ];

  // Integrations list
  const integrationsList = [
    { name: 'Stripe Payments', icon: 'stripe', description: 'Process payments and subscriptions', enabled: true },
    { name: 'MailChimp', icon: 'envelope', description: 'Email marketing automation', enabled: true },
    { name: 'Google Calendar', icon: 'google', description: 'Sync class schedules', enabled: false },
    { name: 'Fitbit', icon: 'heartbeat', description: 'Import workout and health data', enabled: true },
    { name: 'Apple Health', icon: 'apple', description: 'Health data synchronization', enabled: false }
  ];

  // Notification sounds
  const notificationSounds = ['Default', 'Chime', 'Bell', 'Beep'];



  useEffect(() => {
    const fetchSettings = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('http://localhost:5000/api/admin/settings');
        const data = await response.json();
        if (data.success && data.data) {
          setSettings(prev => ({
            ...prev,
            ...data.data,
            general: { ...prev.general, ...(data.data.general || {}) },
            api: { 
              ...prev.api, 
              ...(data.data.api || {}),
              keys: data.data.api?.keys || []
            },
            staffMembers: data.data.staffMembers || prev.staffMembers
          }));
        }

        // Fetch all users from database
        const usersResponse = await fetch('http://localhost:5000/api/admin/users');
        const usersData = await usersResponse.json();
        if (usersData.success && usersData.data) {
          const formattedUsers = usersData.data.map(item => ({
            _id: item.user._id,
            name: item.user.name,
            email: item.user.email,
            role: item.user.role.charAt(0).toUpperCase() + item.user.role.slice(1),
            status: 'Active',
            lastActive: 'Recently',
            initials: item.user.name.split(' ').map(n => n[0]).join('').toUpperCase()
          }));
          setSettings(prev => ({ ...prev, staffMembers: formattedUsers }));
        }

        const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
        if (token) {
          const profileResponse = await fetch('http://localhost:5000/api/profile/me', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          const profileData = await profileResponse.json();
          if (profileData.success && profileData.data) {
            setUserAvatar(profileData.data.image || null);
            setUserName(profileData.data.name || 'Fit Admin');
          }
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSettings(prev => ({
          ...prev,
          appearance: {
            ...prev.appearance,
            logo: reader.result
          }
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetLogo = () => {
    setSettings(prev => ({
      ...prev,
      appearance: {
        ...prev.appearance,
        logo: null
      }
    }));
  };

  const handleUserAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        alert('Only JPG, PNG, and WEBP images are allowed');
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size must be less than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = async () => {
        setUserAvatar(reader.result);
        // Save to database
        try {
          const token = localStorage.getItem('accessToken');
          await fetch('http://localhost:5000/api/profile', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ image: reader.result })
          });
        } catch (error) {
          console.error('Error saving avatar:', error);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddStaff = () => {
    setEditingStaff(null);
    setStaffForm({ name: '', email: '', password: '', role: 'user', status: 'Active' });
    setShowStaffModal(true);
  };

  const handleEditStaff = (staff) => {
    if (!staff._id && !staff.id) {
      toast.error('Cannot edit: Invalid user ID');
      return;
    }
    setEditingStaff(staff);
    setStaffForm({ name: staff.name, email: staff.email, password: '', role: staff.role?.toLowerCase() || 'user', status: staff.status });
    setShowStaffModal(true);
  };

  const handleDeleteStaff = (staff) => {
    const staffId = staff._id || staff.id;
    if (!staffId) {
      toast.error('Cannot delete: Invalid user ID');
      return;
    }
    
    setModalConfig({
      title: 'Remove Staff Member',
      message: 'Are you sure you want to remove this staff member? This action cannot be undone.',
      onConfirm: async () => {
        try {
          const response = await fetch(`http://localhost:5000/api/admin/settings/staff/${staffId}`, {
            method: 'DELETE'
          });
          
          const data = await response.json();
          
          if (data.success) {
            setSettings(prev => ({ ...prev, staffMembers: prev.staffMembers.filter(s => (s._id || s.id) !== staffId) }));
            toast.success('User deleted successfully!');
          } else {
            toast.error(data.error || 'Failed to delete user');
          }
        } catch (error) {
          console.error('Error deleting staff:', error);
          toast.error('Failed to delete user: ' + error.message);
        }
        setShowConfirmation(false);
      }
    });
    setShowConfirmation(true);
  };

  const handleStaffSubmit = async (e) => {
    e.preventDefault();
    
    if (!staffForm.name || !staffForm.email || !staffForm.role || !staffForm.status) {
      toast.error('Please fill all fields');
      return;
    }
    
    if (!editingStaff && !staffForm.password) {
      toast.error('Please enter a password');
      return;
    }
    
    try {
      if (editingStaff) {
        const staffId = editingStaff._id || editingStaff.id;
        if (!staffId) {
          toast.error('Cannot update: Invalid user ID');
          return;
        }
        
        const response = await fetch(`http://localhost:5000/api/admin/settings/staff/${staffId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: staffForm.name,
            email: staffForm.email,
            role: staffForm.role,
            status: staffForm.status
          })
        });
        
        const data = await response.json();
        
        if (data.success) {
          const updatedMembers = settings.staffMembers.map(s => 
            (s._id || s.id) === staffId
              ? { ...s, name: staffForm.name, email: staffForm.email, role: staffForm.role, status: staffForm.status, initials: staffForm.name.split(' ').map(n => n[0]).join('').toUpperCase() }
              : s
          );
          setSettings(prev => ({ ...prev, staffMembers: updatedMembers }));
          toast.success('User updated successfully!');
        } else {
          toast.error(data.error || 'Failed to update user');
        }
      } else {
        const requestBody = {
          name: staffForm.name,
          email: staffForm.email,
          password: staffForm.password,
          role: staffForm.role
        };
        
        console.log('Sending registration request:', requestBody);
        
        let response = await fetch('http://localhost:5000/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestBody)
        });
        
        let data = await response.json();
        console.log('Registration response:', data);
        
        if (!response.ok && data.error === 'User already exists') {
          toast.error('This email is already registered.');
          setShowStaffModal(false);
          return;
        } else if (!response.ok) {
          throw new Error(data.error || `HTTP error! status: ${response.status}`);
        } else if (data.success) {
          console.log('User created successfully with role:', data.user?.role);
          const newUser = {
            _id: data.user?.id || data.user?._id || Date.now().toString(),
            name: staffForm.name,
            email: staffForm.email,
            role: staffForm.role.charAt(0).toUpperCase() + staffForm.role.slice(1),
            status: staffForm.status,
            lastActive: 'Just now',
            initials: staffForm.name.split(' ').map(n => n[0]).join('').toUpperCase()
          };
          setSettings(prev => ({ ...prev, staffMembers: [...prev.staffMembers, newUser] }));
          toast.success(`User added successfully!`);
          
          // Refresh the members list
          const usersResponse = await fetch('http://localhost:5000/api/admin/users');
          const usersData = await usersResponse.json();
          if (usersData.success && usersData.data) {
            const formattedUsers = usersData.data.map(item => ({
              _id: item.user._id,
              name: item.user.name,
              email: item.user.email,
              role: item.user.role.charAt(0).toUpperCase() + item.user.role.slice(1),
              status: 'Active',
              lastActive: 'Recently',
              initials: item.user.name.split(' ').map(n => n[0]).join('').toUpperCase()
            }));
            setSettings(prev => ({ ...prev, staffMembers: formattedUsers }));
          }
        }
      }
      setShowStaffModal(false);
      setStaffForm({ name: '', email: '', password: '', role: 'user', status: 'Active' });
    } catch (error) {
      console.error('Error saving user:', error);
      toast.error(`Failed: ${error.message}`);
    }
  };

  const handleSaveSettings = async () => {
    const btn = saveBtnRef.current;
    const originalContent = btn ? btn.innerHTML : '<i class="fas fa-save"></i> Save Changes';

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
    }

    try {
      const response = await fetch('http://localhost:5000/api/admin/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(settings)
      });
      const data = await response.json();

      if (data.success) {
        setModalConfig({
          title: 'Success!',
          message: 'Your settings have been saved successfully.',
          onConfirm: () => setShowSuccess(false)
        });
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        alert(data.message || 'Failed to save settings');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('An error occurred while saving settings');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalContent;
      }
    }
  };

  const handleDangerAction = (action) => {
    let title, message;
    switch (action) {
      case 'clear':
        title = 'Clear All Data';
        message = 'This will permanently delete all member data, workouts, nutrition logs, and records. This action cannot be undone.';
        break;
      case 'reset':
        title = 'Reset System';
        message = 'This will reset all settings to factory defaults. Your data will be preserved, but all configurations will be lost.';
        break;
      case 'delete':
        title = 'Delete Account';
        message = 'This will permanently delete your FitTrack Pro account and all associated data. This action cannot be undone.';
        break;
    }
    
    setModalConfig({
      title,
      message,
      onConfirm: () => {
        setShowConfirmation(false);
        // Here you would implement the actual action
      }
    });
    setShowConfirmation(true);
  };

  const updateSetting = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));

    if (section === 'appearance' && key === 'theme') {
      setIsDarkMode(value !== 'light');
    }
  };

  const updateNestedSetting = (section, parentKey, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [parentKey]: {
          ...prev[section][parentKey],
          [key]: value
        }
      }
    }));
  };

  const filteredNavItems = navItems.filter(item =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'general':
        return renderGeneralSettings();
      case 'appearance':
        return renderAppearanceSettings();
      case 'notifications':
        return renderNotificationsSettings();
      case 'users':
        return renderUserManagement();
      case 'permissions':
        return renderPermissionsSettings();
      case 'integrations':
        return renderIntegrationsSettings();
      case 'billing':
        return renderBillingSettings();
      case 'security':
        return renderSecuritySettings();
      case 'backup':
        return renderBackupSettings();
      case 'api':
        return renderApiSettings();
      case 'danger':
        return renderDangerZone();
      default:
        return renderGeneralSettings();
    }
  };

  const renderGeneralSettings = () => (
    <div className="settings-section active">
      <div className="section-card black-card">
        <h3>General Settings</h3>
        
        <div className="section-content">
          <div className="section-group">
            <h4>Business Information</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Gym Name</label>
                <input
                  type="text"
                  className="black-bg"
                  value={settings.general.gymName}
                  onChange={(e) => updateSetting('general', 'gymName', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Contact Email</label>
                <input
                  type="email"
                  className="black-bg"
                  value={settings.general.contactEmail}
                  onChange={(e) => updateSetting('general', 'contactEmail', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  className="black-bg"
                  value={settings.general.phoneNumber}
                  onChange={(e) => updateSetting('general', 'phoneNumber', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Website</label>
                <input
                  type="url"
                  className="black-bg"
                  value={settings.general.website}
                  onChange={(e) => updateSetting('general', 'website', e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Address</label>
              <textarea
                className="black-bg"
                value={settings.general.address}
                onChange={(e) => updateSetting('general', 'address', e.target.value)}
                rows="3"
              />
            </div>
          </div>

          <div className="section-group">
            <h4>System Preferences</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>Time Zone</label>
                  <p>Set the default time zone for your gym</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.general.timeZone}
                  onChange={(e) => updateSetting('general', 'timeZone', e.target.value)}
                >
                  <option>America/New_York</option>
                  <option>America/Los_Angeles</option>
                  <option>Europe/London</option>
                  <option>Asia/Tokyo</option>
                </select>
              </div>

              <div className="preference-item">
                <div>
                  <label>Date Format</label>
                  <p>How dates are displayed throughout the system</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.general.dateFormat}
                  onChange={(e) => updateSetting('general', 'dateFormat', e.target.value)}
                >
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>

              <div className="preference-item">
                <div>
                  <label>Measurement System</label>
                  <p>Units for weight and measurements</p>
                </div>
                <div className="radio-group">
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="units"
                      checked={settings.general.measurementSystem === 'imperial'}
                      onChange={() => updateSetting('general', 'measurementSystem', 'imperial')}
                    />
                    Imperial (lbs, inches)
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="units"
                      checked={settings.general.measurementSystem === 'metric'}
                      onChange={() => updateSetting('general', 'measurementSystem', 'metric')}
                    />
                    Metric (kg, cm)
                  </label>
                </div>
              </div>

              <div className="preference-item">
                <div>
                  <label>Enable Maintenance Mode</label>
                  <p>Temporarily disable member access for maintenance</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.general.maintenanceMode}
                    onChange={(e) => updateSetting('general', 'maintenanceMode', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="section-group">
            <h4>Gym Operating Hours</h4>
            <div className="hours-list">
              <div className="hours-item">
                <span>Monday - Friday</span>
                <input
                  type="text"
                  className="black-bg"
                  value={settings.general.operatingHours.weekday}
                  onChange={(e) => updateNestedSetting('general', 'operatingHours', 'weekday', e.target.value)}
                />
              </div>
              <div className="hours-item">
                <span>Saturday</span>
                <input
                  type="text"
                  className="black-bg"
                  value={settings.general.operatingHours.saturday}
                  onChange={(e) => updateNestedSetting('general', 'operatingHours', 'saturday', e.target.value)}
                />
              </div>
              <div className="hours-item">
                <span>Sunday</span>
                <input
                  type="text"
                  className="black-bg"
                  value={settings.general.operatingHours.sunday}
                  onChange={(e) => updateNestedSetting('general', 'operatingHours', 'sunday', e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAppearanceSettings = () => (
    <div className="settings-section">
      <div className="section-card black-card">
        <h3>Appearance Settings</h3>
        
        <div className="section-content">
          <div className="section-group">
            <h4>Theme Customization</h4>
            <div className="theme-grid">
              {colorThemes.map(theme => (
                <div key={theme.id} className="theme-option">
                  <div
                    className={`color-picker ${theme.colorClass} ${settings.appearance.theme === theme.id ? 'selected' : ''}`}
                    onClick={() => updateSetting('appearance', 'theme', theme.id)}
                  ></div>
                  <span>{theme.label}</span>
                </div>
              ))}
            </div>
            
            <div className="form-group">
              <label>Primary Color</label>
              <input
                type="color"
                className="black-bg"
                value={settings.appearance.primaryColor}
                onChange={(e) => updateSetting('appearance', 'primaryColor', e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <label>Secondary Color</label>
              <input
                type="color"
                className="black-bg"
                value={settings.appearance.secondaryColor}
                onChange={(e) => updateSetting('appearance', 'secondaryColor', e.target.value)}
              />
            </div>
          </div>

          <div className="section-group">
            <h4>Logo & Branding</h4>
            <div className="logo-upload">
              <div className="avatar-upload black-bg" style={{ 
                backgroundImage: settings.appearance.logo ? `url(${settings.appearance.logo})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {!settings.appearance.logo && <i className="fas fa-dumbbell"></i>}
              </div>
              <div>
                <input 
                  type="file" 
                  ref={logoInputRef} 
                  style={{ display: 'none' }} 
                  accept="image/*" 
                  onChange={handleLogoUpload} 
                />
                <button className="btn btn-outline black-card" onClick={() => logoInputRef.current.click()}>Upload New Logo</button>
                <button className="btn btn-outline black-card" onClick={handleResetLogo}>Reset to Default</button>
              </div>
            </div>
          </div>

          <div className="section-group">
            <h4>Dashboard Preferences</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>Default Dashboard View</label>
                  <p>Which dashboard loads by default</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.appearance.defaultDashboard}
                  onChange={(e) => updateSetting('appearance', 'defaultDashboard', e.target.value)}
                >
                  <option>Analytics Dashboard</option>
                  <option>Members Dashboard</option>
                  <option>Workouts Dashboard</option>
                  <option>Nutrition Dashboard</option>
                </select>
              </div>

              <div className="preference-item">
                <div>
                  <label>Show Welcome Message</label>
                  <p>Display welcome message on dashboard</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.appearance.welcomeMessage}
                    onChange={(e) => updateSetting('appearance', 'welcomeMessage', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Enable Animations</label>
                  <p>Enable page transition animations</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.appearance.animationsEnabled}
                    onChange={(e) => updateSetting('appearance', 'animationsEnabled', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotificationsSettings = () => (
    <div className="settings-section">
      <div className="section-card black-card">
        <h3>Notification Settings</h3>
        
        <div className="section-content">
          <div className="section-group">
            <h4>Email Notifications</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>New Member Signups</label>
                  <p>Receive email when new members join</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.emailNewMembers}
                    onChange={(e) => updateSetting('notifications', 'emailNewMembers', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Membership Renewals</label>
                  <p>Get notified about upcoming renewals</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.emailRenewals}
                    onChange={(e) => updateSetting('notifications', 'emailRenewals', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Class Bookings</label>
                  <p>Notifications for new class bookings</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.emailBookings}
                    onChange={(e) => updateSetting('notifications', 'emailBookings', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>System Alerts</label>
                  <p>Critical system notifications</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.emailSystemAlerts}
                    onChange={(e) => updateSetting('notifications', 'emailSystemAlerts', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="section-group">
            <h4>In-App Notifications</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>Real-time Updates</label>
                  <p>Show live activity updates</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.inAppUpdates}
                    onChange={(e) => updateSetting('notifications', 'inAppUpdates', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Sound Effects</label>
                  <p>Play sounds for notifications</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.inAppSound}
                    onChange={(e) => updateSetting('notifications', 'inAppSound', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Notification Sound</label>
                  <p>Sound to play for notifications</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.notifications.notificationSound}
                  onChange={(e) => updateSetting('notifications', 'notificationSound', e.target.value)}
                >
                  {notificationSounds.map(sound => (
                    <option key={sound} value={sound}>{sound}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="section-group">
            <h4>SMS Notifications</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>Class Reminders</label>
                  <p>Send SMS reminders before classes</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.smsReminders}
                    onChange={(e) => updateSetting('notifications', 'smsReminders', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Promotional Messages</label>
                  <p>Send promotions and offers</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.smsPromotions}
                    onChange={(e) => updateSetting('notifications', 'smsPromotions', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="form-group">
                <label>SMS Sender ID</label>
                <input
                  type="text"
                  className="black-bg"
                  value={settings.notifications.smsSenderId}
                  onChange={(e) => updateSetting('notifications', 'smsSenderId', e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUserManagement = () => (
    <div className="settings-section">
      <div className="section-card black-card">
        <h3>User Management</h3>
        
        <div className="section-content">
          <div className="section-header">
            <h4>User Accounts</h4>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input 
                type="text" 
                placeholder="Search user..." 
                value={staffSearch}
                onChange={(e) => setStaffSearch(e.target.value)}
                className="black-bg"
              />
              <button className="btn btn-primary" onClick={handleAddStaff}>
                <i className="fas fa-user-plus"></i> Add User
              </button>
            </div>
          </div>

          <div className="staff-table">
            <table>
              <thead>
                <tr>
                  <th>Admin Member</th>
                  <th>Role</th>
                  <th>Last Active</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {settings.staffMembers.filter(staff => 
                  staff.name.toLowerCase().includes(staffSearch.toLowerCase()) || 
                  staff.email.toLowerCase().includes(staffSearch.toLowerCase())
                ).map(staff => (
                  <tr key={staff._id || staff.id}>
                    <td>
                      <div className="staff-info">
                        <div className="staff-avatar black-bg">{staff.initials}</div>
                        <div>
                          <p className="staff-name">{staff.name}</p>
                          <p className="staff-email">{staff.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`role-badge role-${staff.role.toLowerCase().replace(' ', '-')}`}>
                        {staff.role}
                      </span>
                    </td>
                    <td>{staff.lastActive}</td>
                    <td>
                      <span className="status-badge active">{staff.status}</span>
                    </td>
                    <td>
                      <button className="icon-btn text-blue black-bg" onClick={() => handleEditStaff(staff)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="icon-btn text-red black-bg" onClick={() => handleDeleteStaff(staff)}>
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-group">
            <h4>Role Management</h4>
            <div className="roles-grid">
              <div className="role-card black-bg">
                <h5>Super Admin</h5>
                <p>Full system access</p>
                <button className="btn btn-outline black-card" onClick={() => setActiveSection('permissions')}>Manage Permissions</button>
              </div>
              <div className="role-card black-bg">
                <h5>Trainer</h5>
                <p>Workout & member management</p>
                <button className="btn btn-outline black-card" onClick={() => setActiveSection('permissions')}>Manage Permissions</button>
              </div>
              <div className="role-card black-bg">
                <h5>Reception</h5>
                <p>Member check-ins & scheduling</p>
                <button className="btn btn-outline black-card" onClick={() => setActiveSection('permissions')}>Manage Permissions</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPermissionsSettings = () => (
    <div className="settings-section">
      <div className="section-card black-card">
        <h3>Permission Settings</h3>
        
        <div className="section-content">
          <div className="section-group">
            <h4>Module Access Control</h4>
            <div className="permissions-list">
              <div className="permission-item">
                <div>
                  <span className="permission-title">Member Management</span>
                  <p>Add, edit, and delete members</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.permissions.memberManagement}
                  onChange={(e) => updateSetting('permissions', 'memberManagement', e.target.value)}
                >
                  <option>Super Admin Only</option>
                  <option>Admin & Trainers</option>
                  <option>All Staff</option>
                </select>
              </div>

              <div className="permission-item">
                <div>
                  <span className="permission-title">Financial Reports</span>
                  <p>View financial data and reports</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.permissions.financialReports}
                  onChange={(e) => updateSetting('permissions', 'financialReports', e.target.value)}
                >
                  <option>Super Admin Only</option>
                  <option>Admin & Trainers</option>
                  <option>All Staff</option>
                </select>
              </div>

              <div className="permission-item">
                <div>
                  <span className="permission-title">Class Scheduling</span>
                  <p>Create and manage classes</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.permissions.classScheduling}
                  onChange={(e) => updateSetting('permissions', 'classScheduling', e.target.value)}
                >
                  <option>Super Admin Only</option>
                  <option>Admin & Trainers</option>
                  <option>All Staff</option>
                </select>
              </div>

              <div className="permission-item">
                <div>
                  <span className="permission-title">System Settings</span>
                  <p>Modify system configuration</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.permissions.systemSettings}
                  onChange={(e) => updateSetting('permissions', 'systemSettings', e.target.value)}
                >
                  <option>Super Admin Only</option>
                  <option>Admin & Trainers</option>
                  <option>All Staff</option>
                </select>
              </div>
            </div>
          </div>

          <div className="section-group">
            <h4>Member Data Access</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>View Personal Information</label>
                  <p>Allow staff to view member personal details</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.permissions.viewPersonalInfo}
                    onChange={(e) => updateSetting('permissions', 'viewPersonalInfo', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>View Health Metrics</label>
                  <p>Allow access to sensitive health data</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.permissions.viewHealthMetrics}
                    onChange={(e) => updateSetting('permissions', 'viewHealthMetrics', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Export Member Data</label>
                  <p>Allow exporting of member information</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.permissions.exportMemberData}
                    onChange={(e) => updateSetting('permissions', 'exportMemberData', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="section-group">
            <h4>Two-Factor Authentication</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>Require 2FA for Admin</label>
                  <p>Force 2FA for all admin accounts</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.permissions.require2FAAdmin}
                    onChange={(e) => updateSetting('permissions', 'require2FAAdmin', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Require 2FA for Trainers</label>
                  <p>Force 2FA for trainer accounts</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.permissions.require2FATrainers}
                    onChange={(e) => updateSetting('permissions', 'require2FATrainers', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderIntegrationsSettings = () => (
    <div className="settings-section">
      <div className="section-card black-card">
        <h3>Integrations</h3>
        
        <div className="section-content">
          <div className="integrations-list">
            {integrationsList.map(integration => (
              <div key={integration.name} className="integration-card black-bg">
                <div className="integration-info">
                  <div className={`integration-icon ${integration.icon}`}>
                    <i className={`fas fa-${integration.icon === 'google' ? 'google' : integration.icon === 'apple' ? 'apple' : integration.icon === 'stripe' ? 'credit-card' : integration.icon}`}></i>
                  </div>
                  <div>
                    <h5>{integration.name}</h5>
                    <p>{integration.description}</p>
                  </div>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.integrations[integration.icon] || false}
                    onChange={(e) => updateSetting('integrations', integration.icon, e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            ))}
          </div>

          <div className="section-group">
            <h4>Webhooks</h4>
            <div className="form-group">
              <label>Webhook URL</label>
              <input
                type="url"
                className="black-bg"
                value={settings.integrations.webhookUrl}
                onChange={(e) => updateSetting('integrations', 'webhookUrl', e.target.value)}
                placeholder="https://your-server.com/webhook"
              />
            </div>
            <div className="form-group">
              <label>Secret Key</label>
              <input
                type="text"
                className="black-bg"
                value={settings.integrations.webhookSecret}
                onChange={(e) => updateSetting('integrations', 'webhookSecret', e.target.value)}
                placeholder="Enter secret key"
              />
            </div>
            <button className="btn btn-outline black-card">Test Webhook</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBillingSettings = () => (
    <div className="settings-section">
      <div className="section-card black-card">
        <h3>Billing & Subscription</h3>
        
        <div className="section-content">
          <div className="section-group">
            <h4>Current Plan</h4>
            <div className="plan-card current black-bg">
              <div className="plan-header">
                <div>
                  <h5>{settings.billing.plan} Plan</h5>
                  <p>Perfect for medium-sized gyms</p>
                </div>
                <div className="plan-price">
                  <div className="price">$99<span>/month</span></div>
                  <p>Next billing: {settings.billing.nextBilling}</p>
                </div>
              </div>
              <div className="plan-stats">
                <div className="stat">
                  <div className="stat-value">500</div>
                  <div className="stat-label">Member Limit</div>
                </div>
                <div className="stat">
                  <div className="stat-value">5</div>
                  <div className="stat-label">Staff Accounts</div>
                </div>
                <div className="stat">
                  <div className="stat-value">24/7</div>
                  <div className="stat-label">Support</div>
                </div>
              </div>
            </div>

            <div className="plans-grid">
              {billingPlans.map(plan => (
                <div key={plan.name} className={`plan-option ${plan.current ? 'current' : ''} black-bg`}>
                  <h5>{plan.name}</h5>
                  <div className="price">${plan.price}<span>/month</span></div>
                  <p>Up to {plan.members} members</p>
                  <button className={`btn ${plan.current ? 'btn-primary' : 'btn-outline black-card'}`}>
                    {plan.button}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="section-group">
            <h4>Payment Method</h4>
            <div className="payment-method black-bg">
              <div className="payment-info">
                <i className="fab fa-cc-visa"></i>
                <div>
                  <p className="card-type">{settings.billing.cardType} ending in {settings.billing.cardLastFour}</p>
                  <p className="card-expiry">Expires {settings.billing.cardExpiry}</p>
                </div>
              </div>
              <button className="btn btn-outline black-card">Update Card</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="settings-section">
      <div className="section-card black-card">
        <h3>Security Settings</h3>
        
        <div className="section-content">
          <div className="section-group">
            <h4>Password Policy</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>Minimum Password Length</label>
                  <p>Require passwords of at least this length</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.security.minPasswordLength}
                  onChange={(e) => updateSetting('security', 'minPasswordLength', e.target.value)}
                >
                  <option>8</option>
                  <option>12</option>
                  <option>16</option>
                </select>
              </div>

              <div className="preference-item">
                <div>
                  <label>Require Special Characters</label>
                  <p>Passwords must contain special characters</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.security.requireSpecialChars}
                    onChange={(e) => updateSetting('security', 'requireSpecialChars', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Password Expiration</label>
                  <p>Require password change every</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.security.passwordExpiration}
                  onChange={(e) => updateSetting('security', 'passwordExpiration', e.target.value)}
                >
                  <option>30 days</option>
                  <option>60 days</option>
                  <option>90 days</option>
                  <option>Never</option>
                </select>
              </div>
            </div>
          </div>

          <div className="section-group">
            <h4>Login Security</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>Failed Login Attempts</label>
                  <p>Lock account after this many failed attempts</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.security.failedLoginAttempts}
                  onChange={(e) => updateSetting('security', 'failedLoginAttempts', e.target.value)}
                >
                  <option>3</option>
                  <option>5</option>
                  <option>10</option>
                </select>
              </div>

              <div className="preference-item">
                <div>
                  <label>Session Timeout</label>
                  <p>Automatically log out after inactivity</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.security.sessionTimeout}
                  onChange={(e) => updateSetting('security', 'sessionTimeout', e.target.value)}
                >
                  <option>15 minutes</option>
                  <option>30 minutes</option>
                  <option>1 hour</option>
                  <option>4 hours</option>
                </select>
              </div>

              <div className="preference-item">
                <div>
                  <label>IP Whitelist</label>
                  <p>Restrict admin access to specific IP addresses</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.security.ipWhitelist}
                    onChange={(e) => updateSetting('security', 'ipWhitelist', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="section-group">
            <h4>Audit Log</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>Login Activity</label>
                  <p>Track all user login attempts</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.security.auditLogin}
                    onChange={(e) => updateSetting('security', 'auditLogin', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Data Changes</label>
                  <p>Log all modifications to member data</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.security.auditDataChanges}
                    onChange={(e) => updateSetting('security', 'auditDataChanges', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Financial Transactions</label>
                  <p>Record all payment activities</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.security.auditFinancial}
                    onChange={(e) => updateSetting('security', 'auditFinancial', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="section-group">
            <h4>SSL Certificate</h4>
            <div className="ssl-certificate black-bg">
              <div className="ssl-status">
                <i className="fas fa-lock"></i>
                <span>SSL Certificate Active</span>
              </div>
              <p>Your site is secured with an SSL certificate. Expires: Dec 31, 2024</p>
              <button className="btn btn-outline black-card">Renew Certificate</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBackupSettings = () => (
    <div className="settings-section">
      <div className="section-card black-card">
        <h3>Backup & Restore</h3>
        
        <div className="section-content">
          <div className="section-group">
            <h4>Automatic Backups</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>Enable Automatic Backups</label>
                  <p>Automatically backup your data</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.backup.autoBackup}
                    onChange={(e) => updateSetting('backup', 'autoBackup', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="preference-item">
                <div>
                  <label>Backup Frequency</label>
                  <p>How often to create backups</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.backup.backupFrequency}
                  onChange={(e) => updateSetting('backup', 'backupFrequency', e.target.value)}
                >
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                </select>
              </div>

              <div className="preference-item">
                <div>
                  <label>Retention Period</label>
                  <p>How long to keep backup files</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.backup.retentionPeriod}
                  onChange={(e) => updateSetting('backup', 'retentionPeriod', e.target.value)}
                >
                  <option>7 days</option>
                  <option>30 days</option>
                  <option>90 days</option>
                  <option>1 year</option>
                </select>
              </div>
            </div>
          </div>

          <div className="section-group">
            <h4>Recent Backups</h4>
            <div className="backups-list">
              {settings.backup.recentBackups.map((backup, index) => (
                <div key={index} className="backup-item black-bg">
                  <div className="backup-info">
                    <span className="backup-name">Backup - {backup.date}</span>
                    <p className="backup-details">{backup.size} • Completed {backup.time}</p>
                  </div>
                  <button className="btn btn-outline black-card">Download</button>
                </div>
              ))}
            </div>
          </div>

          <div className="section-group">
            <h4>Manual Backup</h4>
            <div className="backup-actions">
              <button className="btn btn-primary">
                <i className="fas fa-download"></i>
                <span>Create Backup Now</span>
              </button>
              <button className="btn btn-outline black-card">
                <i className="fas fa-upload"></i>
                <span>Restore from Backup</span>
              </button>
            </div>
          </div>

          <div className="section-group">
            <h4>Backup Storage</h4>
            <div className="storage-info black-bg">
              <div className="storage-header">
                <span>Storage Used</span>
                <span>{settings.backup.storageUsed} MB / {settings.backup.storageTotal} MB</span>
              </div>
              <div className="storage-bar">
                <div 
                  className="storage-progress"
                  style={{ width: `${(settings.backup.storageUsed / settings.backup.storageTotal) * 100}%` }}
                ></div>
              </div>
              <p>{((settings.backup.storageUsed / settings.backup.storageTotal) * 100).toFixed(1)}% of storage quota used</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderApiSettings = () => (
    <div className="settings-section">
      <div className="section-card black-card">
        <h3>API Settings</h3>
        
        <div className="section-content">
          <div className="section-group">
            <h4>API Access</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>Enable API Access</label>
                  <p>Allow external applications to connect</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.api.enabled}
                    onChange={(e) => updateSetting('api', 'enabled', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="form-group">
                <label>API Base URL</label>
                <div className="api-url black-bg">
                  <code>{settings.api.baseUrl}</code>
                  <button className="icon-btn text-blue" onClick={() => navigator.clipboard.writeText(settings.api.baseUrl)}>
                    <i className="fas fa-copy"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="section-group">
            <h4>API Keys</h4>
            <div className="api-keys-list">
              {(settings.api.keys || []).map((apiKey, index) => (
                <div key={index} className="api-key-item black-bg">
                  <code>{apiKey.key || apiKey}</code>
                  <div className="api-key-actions">
                    <button className="icon-btn text-blue" onClick={() => {
                    navigator.clipboard.writeText(apiKey.key || apiKey);
                    toast.success('API Key copied to clipboard!');
                  }}>
                      <i className="fas fa-copy"></i>
                    </button>
                    <button className="icon-btn text-red" onClick={async () => {
                      try {
                        const response = await fetch(`http://localhost:5000/api/admin/settings/api-key/${apiKey.key || apiKey}`, {
                          method: 'DELETE'
                        });
                        const data = await response.json();
                        if (data.success) {
                          setSettings(prev => ({
                            ...prev,
                            api: {
                              ...prev.api,
                              keys: prev.api.keys.filter((_, i) => i !== index)
                            }
                          }));
                          toast.success('API Key deleted successfully!');
                        } else {
                          toast.error(data.error || 'Failed to delete API key');
                        }
                      } catch (err) {
                        console.error(err);
                        toast.error('Failed to delete API key');
                      }
                    }}>
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
              <button className="btn btn-outline black-card" onClick={async () => {
                try {
                  const response = await fetch('http://localhost:5000/api/admin/settings/api-key', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name: 'API Key ' + ((settings.api.keys?.length || 0) + 1) })
                  });
                  const data = await response.json();
                  if (data.success) {
                    setSettings(prev => ({
                      ...prev,
                      api: {
                        ...prev.api,
                        keys: [...(prev.api.keys || []), data.data]
                      }
                    }));
                    await navigator.clipboard.writeText(data.data.key);
                    toast.success('API Key generated and copied to clipboard!');
                  } else {
                    toast.error(data.error || 'Failed to generate API key');
                  }
                } catch (err) {
                  console.error(err);
                  toast.error('Failed to generate API key');
                }
              }}>
                <i className="fas fa-plus"></i> Generate New API Key
              </button>
            </div>
          </div>

          <div className="section-group">
            <h4>Rate Limiting</h4>
            <div className="preference-list">
              <div className="preference-item">
                <div>
                  <label>Requests per Minute</label>
                  <p>Maximum API requests per minute</p>
                </div>
                <select
                  className="black-bg"
                  value={settings.api.rateLimit}
                  onChange={(e) => updateSetting('api', 'rateLimit', e.target.value)}
                >
                  <option>60</option>
                  <option>120</option>
                  <option>300</option>
                  <option>1000</option>
                </select>
              </div>

              <div className="form-group">
                <label>Whitelisted IPs</label>
                <textarea
                  className="black-bg"
                  placeholder="Enter IP addresses (one per line)"
                  rows="4"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDangerZone = () => (
    <div className="settings-section">
      <div className="section-card black-card">
        <h3>Danger Zone</h3>
        
        <div className="danger-zone">
          <h4>Irreversible Actions</h4>
          <p>These actions cannot be undone. Proceed with extreme caution.</p>
          
          <div className="danger-actions">
            <div className="danger-action black-bg">
              <div>
                <h5>Clear All Data</h5>
                <p>Permanently delete all member data, workouts, and records</p>
              </div>
              <button className="btn btn-danger" onClick={() => handleDangerAction('clear')}>
                Clear Data
              </button>
            </div>
            
            <div className="danger-action black-bg">
              <div>
                <h5>Reset System</h5>
                <p>Reset all settings to factory defaults</p>
              </div>
              <button className="btn btn-danger" onClick={() => handleDangerAction('reset')}>
                Reset System
              </button>
            </div>
            
            <div className="danger-action black-bg">
              <div>
                <h5>Delete Account</h5>
                <p>Permanently delete your FitTrack Pro account</p>
              </div>
              <button className="btn btn-danger" onClick={() => handleDangerAction('delete')}>
                Delete Account
              </button>
            </div>
          </div>
        </div>

        <div className="section-group">
          <h4>Export All Data</h4>
          <div className="export-section black-bg">
            <p>Download a complete backup of all your data including members, workouts, nutrition logs, and settings.</p>
            <button className="btn btn-outline black-card">
              <i className="fas fa-file-export"></i> Export All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`fittrack-settings ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
      <SharedNavbar />
      <div className="main-layout">
        {/* Sidebar */}
        <AdminSidebar isOpen={sidebarOpen} />

        {/* Main Content */}
        <main className="main-content" style={{ marginLeft: sidebarOpen ? '188px' : '0', transition: 'margin-left 0.3s ease' }}>
          {/* Top Bar */}
          <header className="top-bar black-card">
            <div className="top-bar-left">
              <div className="search-box black-bg">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  placeholder="Search settings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="black-bg"
                />
              </div>
            </div>
            
            <div className="top-bar-right">
              <button className="theme-toggle black-bg" onClick={toggleTheme}>
                <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
              </button>
              <button className="btn save-btn" onClick={handleSaveSettings} ref={saveBtnRef} style={{ background: '#ef4444', color: 'white', border: 'none', cursor: 'pointer', transition: 'all 0.2s', padding: '0.625rem 1.25rem', borderRadius: '0.75rem', fontWeight: '500', fontSize: '0.875rem' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <i className="fas fa-save"></i> Save Changes
              </button>
              <div className="divider"></div>
              <div className="user-menu black-bg">
                <input 
                  type="file" 
                  ref={userAvatarInputRef} 
                  style={{ display: 'none' }} 
                  accept="image/*" 
                  onChange={handleUserAvatarUpload} 
                />
                <div 
                  className="user-avatar" 
                  onClick={() => userAvatarInputRef.current.click()}
                  style={{
                    backgroundImage: userAvatar ? `url(${userAvatar})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    cursor: 'pointer',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: userAvatar ? undefined : '#ef4444'
                  }}
                >
                  {!userAvatar && <i className="fas fa-user"></i>}
                </div>
                <span className="user-name">{userName}</span>
                <i className="fas fa-chevron-down"></i>
              </div>
            </div>
          </header>

          {/* Settings Content */}
          <div className="settings-content">
            <div className="settings-header">
              <h2>Settings</h2>
              <p>Configure your fitness tracking system and preferences</p>
            </div>

            <div className="settings-grid">
              {/* Settings Navigation */}
              <div className="settings-nav">
                <div className="nav-card black-card">
                  {filteredNavItems.map(item => (
                    <div
                      key={item.id}
                      className={`nav-item ${activeSection === item.id ? 'active' : ''} ${item.danger ? 'danger' : ''} black-bg`}
                      onClick={() => handleNavClick(item.id)}
                    >
                      <i className={`fas fa-${item.icon}`}></i>
                      {item.label}
                    </div>
                  ))}
                </div>

                {/* System Status */}
                <div className="status-card black-card">
                  <h3>System Status</h3>
                  <div className="status-list">
                    <div className="status-item">
                      <span>System Version</span>
                      <span>v3.2.1</span>
                    </div>
                    <div className="status-item">
                      <span>Last Updated</span>
                      <span>Oct 12, 2023</span>
                    </div>
                    <div className="status-item">
                      <span>Database Size</span>
                      <span>245 MB</span>
                    </div>
                    <div className="status-item">
                      <span>Active Users</span>
                      <span className="text-green">342</span>
                    </div>
                    <div className="status-item">
                      <span>System Health</span>
                      <span className="text-green">Excellent</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Settings Sections */}
              <div className="settings-sections">
                {renderSection()}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Modals */}
      {showConfirmation && (
        <div className="modal-overlay" onClick={() => setShowConfirmation(false)}>
          <div className="modal-content black-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{modalConfig.title}</h3>
              <button className="modal-close black-bg" onClick={() => setShowConfirmation(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <p>{modalConfig.message}</p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline black-card" onClick={() => setShowConfirmation(false)}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={modalConfig.onConfirm}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {showSuccess && (
        <div className="modal-overlay" onClick={() => setShowSuccess(false)}>
          <div className="modal-content success-modal black-card" onClick={(e) => e.stopPropagation()}>
            <div className="success-icon">
              <i className="fas fa-check"></i>
            </div>
            <h3>{modalConfig.title}</h3>
            <p>{modalConfig.message}</p>
            <button className="btn btn-primary" onClick={() => setShowSuccess(false)}>
              OK
            </button>
          </div>
        </div>
      )}

      {showStaffModal && (
        <div className="modal-overlay" onClick={() => setShowStaffModal(false)}>
          <div className="modal-content black-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingStaff ? 'Edit User' : 'Add New User'}</h3>
              <button className="modal-close black-bg" onClick={() => setShowStaffModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleStaffSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" className="black-bg" required value={staffForm.name} onChange={(e) => setStaffForm({...staffForm, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" className="black-bg" required value={staffForm.email} onChange={(e) => setStaffForm({...staffForm, email: e.target.value})} />
                </div>
                {!editingStaff && (
                  <div className="form-group">
                    <label>Password</label>
                    <input type="password" className="black-bg" required value={staffForm.password} onChange={(e) => setStaffForm({...staffForm, password: e.target.value})} placeholder="Enter password" />
                  </div>
                )}
                <div className="form-group">
                  <label>Role</label>
                  <select className="black-bg" value={staffForm.role} onChange={(e) => setStaffForm({...staffForm, role: e.target.value})} required>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select className="black-bg" value={staffForm.status} onChange={(e) => setStaffForm({...staffForm, status: e.target.value})} required>
                    <option value="" disabled>Select Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline black-card" onClick={() => setShowStaffModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingStaff ? 'Update User' : 'Add User'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Styles */}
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
        }

        .black-bg {
          background: #000000 !important;
          border: 1px solid #1f2937;
          color: #f3f4f6;
        }

        .black-bg:focus {
          border-color: #3b82f6;
          outline: none;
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
          background: #000000;
          border: 1px solid #1f2937;
          color: #9ca3af;
          font-size: 1.25rem;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 0.5rem;
          transition: all 0.2s;
        }

        .sidebar-toggle:hover {
          border-color: #3b82f6;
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
          border-color: #3b82f6;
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

        .btn-danger {
          background: #ef4444;
          color: white;
        }

        .btn-danger:hover {
          background: #dc2626;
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
          border-color: #3b82f6;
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

        /* Settings Content */
        .settings-content {
          padding: 2rem;
        }

        .settings-header {
          margin-bottom: 2rem;
        }

        .settings-header h2 {
          margin: 0 0 0.25rem;
          font-size: 1.875rem;
          font-weight: 600;
        }

        .settings-header p {
          margin: 0;
          color: #9ca3af;
        }

        .settings-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 1.5rem;
        }

        /* Navigation */
        .settings-nav {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .nav-card {
          border-radius: 0.75rem;
          padding: 0.75rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 0.25rem;
        }

        .nav-item:hover {
          border-color: #3b82f6;
        }

        .nav-item.active {
          background: #3b82f6;
          color: white;
          border-color: #3b82f6;
        }

        .nav-item.danger {
          color: #ef4444;
        }

        .nav-item.danger:hover {
          border-color: #ef4444;
        }

        .nav-item i {
          width: 20px;
        }

        /* Status Card */
        .status-card {
          border-radius: 0.75rem;
          padding: 1.25rem;
        }

        .status-card h3 {
          margin: 0 0 1rem;
          font-size: 1rem;
          font-weight: 500;
        }

        .status-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .status-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.875rem;
        }

        .status-item span:first-child {
          color: #9ca3af;
        }

        .text-green {
          color: #10b981;
        }

        /* Settings Sections */
        .settings-sections {
          flex: 1;
        }

        .section-card {
          border-radius: 0.75rem;
          padding: 1.5rem;
        }

        .section-card h3 {
          margin: 0 0 1.5rem;
          font-size: 1.125rem;
          font-weight: 500;
        }

        .section-group {
          margin-bottom: 2rem;
        }

        .section-group h4 {
          margin: 0 0 1rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: #9ca3af;
        }

        /* Form Elements */
        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .form-group {
          margin-bottom: 1rem;
        }

        .form-group label {
          display: block;
          font-size: 0.75rem;
          color: #9ca3af;
          margin-bottom: 0.25rem;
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
          transition: all 0.2s;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #3b82f6;
          outline: none;
        }

        .preference-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .preference-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
        }

        .preference-item > div:first-child {
          flex: 1;
        }

        .preference-item label {
          margin: 0;
          font-size: 0.875rem;
        }

        .preference-item p {
          margin: 0.25rem 0 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .preference-item select {
          width: 200px;
          padding: 0.5rem;
          border-radius: 0.375rem;
          border: 1px solid #1f2937;
          background: #000000;
          color: #f3f4f6;
        }

        /* Toggle Switch */
        .toggle-switch {
          position: relative;
          display: inline-block;
          width: 48px;
          height: 24px;
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #1f2937;
          transition: 0.3s;
          border-radius: 34px;
        }

        .toggle-slider:before {
          position: absolute;
          content: "";
          height: 20px;
          width: 20px;
          left: 2px;
          bottom: 2px;
          background-color: white;
          transition: 0.3s;
          border-radius: 50%;
        }

        input:checked + .toggle-slider {
          background-color: #3b82f6;
        }

        input:checked + .toggle-slider:before {
          transform: translateX(24px);
        }

        .radio-group {
          display: flex;
          gap: 1rem;
        }

        .radio-option {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
        }

        .hours-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .hours-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .hours-item span {
          width: 120px;
          font-size: 0.875rem;
        }

        .hours-item input {
          flex: 1;
          padding: 0.5rem;
          border-radius: 0.375rem;
          border: 1px solid #1f2937;
          background: #000000;
          color: #f3f4f6;
        }

        /* Theme Grid */
        .theme-grid {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .theme-option {
          text-align: center;
        }

        .color-picker {
          width: 60px;
          height: 60px;
          border-radius: 0.5rem;
          border: 2px solid transparent;
          cursor: pointer;
          transition: all 0.2s;
        }

        .color-picker.selected {
          border-color: #3b82f6;
        }

        .color-picker.bg-black {
          background: #000000;
          border: 1px solid #1f2937;
        }

        .color-picker.bg-white {
          background: #ffffff;
        }

        .color-picker.bg-gradient-to-r {
          background: linear-gradient(to right, #1e3a8a, #111827);
        }

        /* Logo Upload */
        .logo-upload {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .avatar-upload {
          width: 80px;
          height: 80px;
          border-radius: 0.5rem;
          background: #000000;
          border: 1px solid #1f2937;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          color: #3b82f6;
        }

        /* Staff Table */
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .staff-table {
          overflow-x: auto;
          margin-bottom: 1.5rem;
        }

        .staff-table table {
          width: 100%;
          border-collapse: collapse;
        }

        .staff-table th {
          text-align: left;
          padding: 0.75rem;
          font-size: 0.75rem;
          font-weight: 500;
          color: #9ca3af;
          border-bottom: 1px solid #1f2937;
        }

        .staff-table td {
          padding: 0.75rem;
          border-bottom: 1px solid #1f2937;
        }

        .staff-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .staff-avatar {
          width: 36px;
          height: 36px;
          border-radius: 0.375rem;
          background: #000000;
          border: 1px solid #1f2937;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: #3b82f6;
        }

        .staff-name {
          margin: 0 0 0.25rem;
          font-size: 0.875rem;
        }

        .staff-email {
          margin: 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .role-badge {
          padding: 0.25rem 0.5rem;
          border-radius: 1rem;
          font-size: 0.625rem;
        }

        .role-super-admin {
          background: rgba(139, 92, 246, 0.2);
          color: #8b5cf6;
        }

        .role-trainer {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
        }

        .role-reception {
          background: rgba(59, 130, 246, 0.2);
          color: #3b82f6;
        }

        .status-badge {
          padding: 0.25rem 0.5rem;
          border-radius: 1rem;
          font-size: 0.625rem;
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
        }

        .icon-btn {
          width: 30px;
          height: 30px;
          border-radius: 0.375rem;
          background: #000000;
          border: 1px solid #1f2937;
          color: #9ca3af;
          cursor: pointer;
          margin-right: 0.25rem;
          transition: all 0.2s;
        }

        .icon-btn:hover {
          border-color: #3b82f6;
        }

        .icon-btn.text-blue:hover {
          color: #3b82f6;
          border-color: #3b82f6;
        }

        .icon-btn.text-red:hover {
          color: #ef4444;
          border-color: #ef4444;
        }

        .roles-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        .role-card {
          padding: 1rem;
          border-radius: 0.5rem;
          background: #000000;
          border: 1px solid #1f2937;
        }

        .role-card h5 {
          margin: 0 0 0.25rem;
          font-size: 0.875rem;
        }

        .role-card p {
          margin: 0 0 1rem;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        /* Permissions */
        .permissions-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .permission-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
        }

        .permission-item select {
          width: 200px;
          padding: 0.5rem;
          border-radius: 0.375rem;
          border: 1px solid #1f2937;
          background: #000000;
          color: #f3f4f6;
        }

        .permission-title {
          font-size: 0.875rem;
          font-weight: 500;
        }

        /* Integrations */
        .integrations-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        .integration-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
        }

        .integration-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .integration-icon {
          width: 40px;
          height: 40px;
          border-radius: 0.5rem;
          background: #1f2937;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #3b82f6;
        }

        .integration-info h5 {
          margin: 0 0 0.25rem;
          font-size: 0.875rem;
        }

        .integration-info p {
          margin: 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        /* Billing */
        .plan-card {
          padding: 1.5rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
          margin-bottom: 2rem;
        }

        .plan-card.current {
          border-color: #3b82f6;
        }

        .plan-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
        }

        .plan-header h5 {
          margin: 0 0 0.25rem;
          font-size: 1rem;
        }

        .plan-header p {
          margin: 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .price {
          font-size: 1.5rem;
          font-weight: 600;
        }

        .price span {
          font-size: 0.875rem;
          color: #9ca3af;
          margin-left: 0.25rem;
        }

        .plan-stats {
          display: flex;
          gap: 2rem;
        }

        .plan-stats .stat {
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

        .plans-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        .plan-option {
          padding: 1.5rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
          text-align: center;
        }

        .plan-option.current {
          border-color: #3b82f6;
        }

        .plan-option h5 {
          margin: 0 0 0.5rem;
          font-size: 0.875rem;
        }

        .plan-option p {
          margin: 0.5rem 0 1rem;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .payment-method {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
        }

        .payment-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .payment-info i {
          font-size: 2rem;
          color: #3b82f6;
        }

        .card-type {
          margin: 0 0 0.25rem;
          font-size: 0.875rem;
        }

        .card-expiry {
          margin: 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        /* SSL Certificate */
        .ssl-certificate {
          padding: 1rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
        }

        .ssl-status {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .ssl-status i {
          color: #10b981;
        }

        .ssl-status span {
          font-size: 0.875rem;
          font-weight: 500;
        }

        /* Backup */
        .backups-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .backup-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
        }

        .backup-name {
          font-size: 0.875rem;
        }

        .backup-details {
          margin: 0.25rem 0 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .backup-actions {
          display: flex;
          gap: 1rem;
        }

        .storage-info {
          padding: 1rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
        }

        .storage-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }

        .storage-bar {
          height: 6px;
          background: #1f2937;
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .storage-progress {
          height: 100%;
          background: #3b82f6;
          border-radius: 3px;
        }

        /* API */
        .api-url {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.625rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
        }

        .api-url code {
          flex: 1;
          font-size: 0.875rem;
          color: #f3f4f6;
        }

        .api-keys-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .api-key-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
        }

        .api-key-item code {
          font-family: monospace;
          font-size: 0.875rem;
        }

        .api-key-actions {
          display: flex;
          gap: 0.5rem;
        }

        /* Danger Zone */
        .danger-zone {
          margin-bottom: 2rem;
        }

        .danger-zone h4 {
          margin: 0 0 0.5rem;
          font-size: 1rem;
          color: #ef4444;
        }

        .danger-zone p {
          margin: 0 0 1rem;
          color: #9ca3af;
        }

        .danger-actions {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .danger-action {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
        }

        .danger-action h5 {
          margin: 0 0 0.25rem;
          font-size: 0.875rem;
        }

        .danger-action p {
          margin: 0;
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .export-section {
          padding: 1rem;
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.5rem;
        }

        .export-section p {
          margin: 0 0 1rem;
          color: #9ca3af;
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
          background: #000000;
          border: 1px solid #1f2937;
          border-radius: 0.75rem;
          padding: 1.5rem;
          width: 90%;
          max-width: 500px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .modal-content.success-modal {
          text-align: center;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .modal-header h3 {
          margin: 0;
        }

        .modal-close {
          background: #000000;
          border: 1px solid #1f2937;
          color: #9ca3af;
          width: 32px;
          height: 32px;
          border-radius: 0.375rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .modal-close:hover {
          border-color: #ef4444;
          color: #ef4444;
        }

        .modal-body {
          margin-bottom: 1.5rem;
        }

        .modal-body p {
          margin: 0;
          line-height: 1.5;
        }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
        }

        .success-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: #10b981;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin: 0 auto 1rem;
        }

        /* Responsive */
        @media (max-width: 1200px) {
          .settings-grid {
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

          .form-grid {
            grid-template-columns: 1fr;
          }

          .plans-grid,
          .roles-grid {
            grid-template-columns: 1fr;
          }

          .preference-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }

          .preference-item select {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default FitTrackSettings;