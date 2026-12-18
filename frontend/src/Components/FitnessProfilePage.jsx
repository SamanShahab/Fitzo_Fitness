import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  Camera,
  Ruler,
  Target,
  Flame,
  Dumbbell,
  HeartPulse,
  Lightbulb,
  CheckCircle,
  Utensils,
  LogOut
} from "lucide-react";
import axios from "axios";
import AuthModal from "./AuthModal";

const API_BASE_URL = 'http://localhost:5000/api';

const FitnessProfilePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  // User profile data - editable state
  const [userProfile, setUserProfile] = useState({
    name: '',
    age: '',
    gender: '',
    image: '',
    weight: '',
    height: '',
    goal: '',
    memberSince: ''
  });

  // Fitness metrics - editable state
  const [fitnessMetrics, setFitnessMetrics] = useState({
    caloriesBurned: '',
    workoutsCompleted: '',
    hoursTrained: '',
    weightLoss: '',
    strengthGain: '',
    currentStreak: '',
    avgHeartRate: '',
    sleepHours: '',
    activeMinutes: '',
    bodyFat: '',
    muscleMass: '',
    waterIntake: '',
    steps: '',
    vo2Max: '',
    restingHeartRate: '',
    bmi: '',
    waistCircumference: '',
    hipCircumference: '',
    shoulderCircumference: '',
    chestCircumference: '',
    armCircumference: '',
    thighCircumference: '',
    dietType: '',
    mealsPerDay: ''
  });

  // Goals state
  const [fitnessGoals, setFitnessGoals] = useState([]);

  // Edit mode states
  const [editMode] = useState(true);
  const [activeSection, setActiveSection] = useState('profile');
  const [accentColor, setAccentColor] = useState('red');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authType, setAuthType] = useState('login');
  const [pendingSave, setPendingSave] = useState(false);
  const [saveStatus, setSaveStatus] = useState({ loading: false, error: '' });

  const sections = ['profile', 'body'];

  // Refs for animations
  const profileRef = useRef(null);
  const statsRef = useRef(null);

  // Initialize animations
  useEffect(() => {
    gsap.fromTo(
      profileRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );

    if (statsRef.current) {
      gsap.fromTo(
        statsRef.current.children,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)"
        }
      );
    }
  }, []);

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) return;
      try {
        const response = await axios.get(`${API_BASE_URL}/profile/me`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const profile = response.data?.data;
        if (!profile) return;

        setUserProfile((prev) => ({
          ...prev,
          name: profile.name ?? prev.name,
          age: profile.age ?? prev.age,
          gender: (profile.gender || prev.gender || '').toLowerCase(),
          image: profile.profileImage ?? prev.image,
          weight: profile.weight ?? prev.weight,
          height: profile.height ?? prev.height,
          goal: profile.goal ?? prev.goal
        }));

        if (profile.fitnessMetrics) {
          setFitnessMetrics((prev) => ({ ...prev, ...profile.fitnessMetrics }));
        }
        if (Array.isArray(profile.fitnessGoals)) {
          setFitnessGoals(profile.fitnessGoals);
        }
      } catch (error) {
        setSaveStatus({
          loading: false,
          error: 'Unable to load profile. Please login again.'
        });
      }
    };

    loadProfile();
  }, []);

  // Handle color theme change
  const getColorValue = (color) => {
    switch (color) {
      case 'red': return '#ef4444';
      case 'yellow': return '#f59e0b';
      case 'green': return '#10b981';
      case 'blue': return '#3b82f6';
      case 'purple': return '#8b5cf6';
      default: return '#ef4444';
    };
  };

  const goToNextSection = () => {
    if (activeSection === 'profile' && !isProfileComplete()) {
      setSaveStatus({ loading: false, error: 'Please fill in name, age, gender, height, weight, and goal to continue.' });
      setTimeout(() => setSaveStatus({ loading: false, error: '' }), 3000);
      return;
    }
    setSaveStatus({ loading: false, error: '' });
    const currentIndex = sections.indexOf(activeSection);
    const nextIndex = currentIndex === sections.length - 1 ? 0 : currentIndex + 1;
    setActiveSection(sections[nextIndex]);
  };

  const goToPrevSection = () => {
    const currentIndex = sections.indexOf(activeSection);
    const prevIndex = currentIndex <= 0 ? sections.length - 1 : currentIndex - 1;
    setActiveSection(sections[prevIndex]);
  };

  const isProfileComplete = () => {
    const requiredFields = ['name', 'age', 'gender', 'height', 'weight', 'goal'];
    return requiredFields.every((field) => Boolean(userProfile[field]));
  };

  // Handle profile changes
  const handleProfileChange = (field, value) => {
    setUserProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle metrics changes
  const handleMetricsChange = (field, value) => {
    setFitnessMetrics(prev => ({
      ...prev,
      [field]: parseFloat(value) || value
    }));
  };

  // Handle goal changes
  const handleGoalChange = (id, field, value) => {
    setFitnessGoals(prev => prev.map(goal =>
      goal.id === id ? { ...goal, [field]: value } : goal
    ));
  };

  // Add new goal
  const addNewGoal = () => {
    const newId = fitnessGoals.length > 0 ? Math.max(...fitnessGoals.map(g => g.id)) + 1 : 1;
    setFitnessGoals(prev => [
      ...prev,
      { id: newId, name: 'New Goal', current: '0', target: '0', progress: 0 }
    ]);
  };

  // Remove goal
  const removeGoal = (id) => {
    setFitnessGoals(prev => prev.filter(goal => goal.id !== id));
  };

  // Calculate BMI
  const calculateBMI = () => {
    const heightInMeters = userProfile.height / 100;
    return (userProfile.weight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const handleSave = async () => {
    const requiredFields = ['name', 'age', 'gender', 'height', 'weight', 'goal'];
    const missing = requiredFields.filter((field) => !userProfile[field]);
    if (missing.length > 0) {
      setSaveStatus({ loading: false, error: 'Please fill in name, age, gender, height, weight, and goal before saving.' });
      setTimeout(() => setSaveStatus({ loading: false, error: '' }), 3000);
      return;
    }

    const token = localStorage.getItem('accessToken');
    if (!token) {
      navigate('/login');
      return;
    }

    // Update currentUser in localStorage with new profile data
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const updatedUser = {
      ...currentUser,
      name: userProfile.name,
      age: userProfile.age,
      gender: userProfile.gender,
      image: userProfile.image,
      profileImage: { url: userProfile.image },
      weight: userProfile.weight,
      height: userProfile.height,
      goal: userProfile.goal
    };
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    // Update registeredUsers array so changes persist after re-login and show in admin panel
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const userIndex = registeredUsers.findIndex(u => u.user?.email === currentUser.email || u.user?._id === currentUser._id);
    
    if (userIndex !== -1) {
      registeredUsers[userIndex] = {
        ...registeredUsers[userIndex],
        user: updatedUser,
        fitnessGoal: userProfile.goal,
        weight: userProfile.weight,
        height: userProfile.height,
        name: userProfile.name,
        email: updatedUser.email,
        role: updatedUser.role
      };
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    }

    setSaveStatus({ loading: true, error: '' });
    
    setTimeout(() => {
      setSaveStatus({ loading: false, error: '' });
      gsap.to('.save-success', {
        opacity: 1,
        y: 0,
        duration: 0.5,
        onComplete: () => {
          setTimeout(() => {
            gsap.to('.save-success', { opacity: 0, y: -20, duration: 0.5 });
          }, 2000);
        }
      });
      navigate("/dashboard", { replace: true });
    }, 1000);
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

    const handleAuthSuccess = (user, tokens) => {
      if (tokens?.accessToken) {
        localStorage.setItem('accessToken', tokens.accessToken);
      }
      if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
      }
      setShowAuthModal(false);

      if (authType === 'register') {
        navigate(location.pathname, { state: { ...location.state, fromRegistration: true }, replace: true });
      }

      if (user?.role === 'admin') {
        navigate('/admin', { replace: true });
        return;
      }
      if (pendingSave) {
        setPendingSave(false);
        setTimeout(() => handleSave(), 0);
      }
    };

    // Render metric input field
    const renderMetricInput = (label, value, field, unit = '') => {
      return (
        <div className="mb-4">
          <label className="block text-sm text-gray-400 mb-1">{label}</label>
          {editMode ? (
            <input
              type="number"
              value={value}
              onChange={(e) => handleMetricsChange(field, e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
            />
          ) : (
            <div className="text-xl font-bold">
              {value} {unit}
            </div>
          )}
        </div>
      );
    };

    // Render profile input field
    const renderProfileInput = (label, value, field, type = 'text') => {
      return (
        <div className="mb-4">
          <label className="block text-sm text-gray-400 mb-1">{label}</label>
          {editMode ? (
            <input
              type={type}
              value={value}
              onChange={(e) => handleProfileChange(field, e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
            />
          ) : (
            <div className="text-lg">{value}</div>
          )}
        </div>
      );
    };

    return (
      <>
        <div className="min-h-screen bg-black text-white font-sans">
          {/* Save Success Message */}
          <div className="save-success fixed top-20 right-6 bg-green-600 text-white px-6 py-3 rounded-lg shadow-xl opacity-0 transform -translate-y-5 z-50">
            <div className="flex items-center space-x-2">
              <CheckCircle size={18} />
              <span>Profile saved successfully!</span>
            </div>
          </div>
          {saveStatus.error && (
            <div className="fixed top-20 left-6 bg-red-600 text-white px-6 py-3 rounded-lg shadow-xl z-50">
              {saveStatus.error}
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="flex space-x-6 overflow-x-auto">
                {sections.map(section => (
                  <button
                    key={section}
                    onClick={() => setActiveSection(section)}
                    className={`py-4 px-1 border-b-2 text-sm font-medium whitespace-nowrap ${activeSection === section ? 'border-white' : 'border-transparent text-gray-400 hover:text-gray-300'}`}
                    style={activeSection === section ? { borderBottomColor: getColorValue(accentColor) } : {}}
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Next/Back Controls */}
          <div className="max-w-7xl mx-auto px-4 md:px-8 pt-4">
            <div className="flex justify-between items-center">
              {activeSection !== 'profile' ? (
                <button
                  onClick={goToPrevSection}
                  className="bg-black border border-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition duration-300"
                >
                  Back
                </button>
              ) : (
                <div />
              )}
              {activeSection !== 'body' ? (
                <button
                  onClick={goToNextSection}
                  className="px-4 py-2 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: getColorValue(accentColor) }}
                  disabled={activeSection === 'profile' && !isProfileComplete()}
                >
                  Next
                </button>
              ) : (
                <div />
              )}
            </div>
          </div>

          <main className="p-4 md:p-8 max-w-7xl mx-auto">
            {/* PROFILE SECTION */}
            {activeSection === 'profile' && (
              <div ref={profileRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Profile Card */}
                <div className="lg:col-span-1 bg-black border border-gray-800 rounded-2xl p-6 shadow-2xl">
                  <div className="flex flex-col items-center">
                    {/* Profile Image */}
                    <div className="relative mb-6">
                      <img
                        src={userProfile.image}
                        alt={userProfile.name}
                        className="w-40 h-40 rounded-full border-4 border-gray-700 object-cover"
                      />
                      {editMode && (
                        <div className="absolute bottom-0 right-0">
                          <label className="cursor-pointer bg-gray-700 hover:bg-gray-600 p-2 rounded-full">
                            <input
                              type="file"
                              className="hidden"
                              accept="image/jpeg,image/jpg,image/png,image/webp"
                              onChange={(e) => {
                                const file = e.target.files[0];
                                if (file) {
                                  // Validate file type
                                  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
                                  if (!validTypes.includes(file.type)) {
                                    setSaveStatus({ loading: false, error: 'Only JPG, PNG, and WEBP images are allowed' });
                                    return;
                                  }
                                  // Validate file size (max 5MB)
                                  if (file.size > 5 * 1024 * 1024) {
                                    setSaveStatus({ loading: false, error: 'Image size must be less than 5MB' });
                                    return;
                                  }
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                    handleProfileChange('image', reader.result);
                                    setSaveStatus({ loading: false, error: '' });
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                            />
                            <Camera size={16} />
                          </label>
                        </div>
                      )}
                    </div>

                    {/* Basic Info */}
                    {renderProfileInput('Full Name', userProfile.name, 'name')}

                    <div className="grid grid-cols-2 gap-4 w-full mb-4">
                      <div>
                        {renderProfileInput('Age', userProfile.age, 'age', 'number')}
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-1">Gender</label>
                        {editMode ? (
                          <select
                            value={userProfile.gender}
                            onChange={(e) => handleProfileChange('gender', e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                            required
                          >
                            <option value="" disabled>Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        ) : (
                          <div className="text-lg capitalize">{userProfile.gender || 'Not specified'}</div>
                        )}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Right Stats Card */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Body Measurements */}
                  <div className="bg-black border border-gray-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-lg font-bold mb-4 flex items-center">
                      <Ruler className="mr-2" size={18} /> Body Measurements
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        {renderProfileInput('Weight (kg)', userProfile.weight, 'weight', 'number')}
                      </div>
                      <div>
                        {renderProfileInput('Height (cm)', userProfile.height, 'height', 'number')}
                      </div>
                    </div>

                    <div className="mt-4 p-4 bg-gray-900 rounded-xl">
                      <div className="text-center">
                        <div className="text-sm text-gray-400">BMI</div>
                        <div className="text-2xl font-bold">{calculateBMI()}</div>
                        <div className="text-xs text-green-500 mt-1">Healthy Range</div>
                      </div>
                    </div>
                  </div>

                  {/* Fitness Goal */}
                  <div className="bg-black border border-gray-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-lg font-bold mb-4 flex items-center">
                      <Target className="mr-2" size={18} /> Primary Goal
                    </h3>

                    <label className="block text-sm text-gray-400 mb-1">Fitness Goal</label>
                    {editMode ? (
                      <select
                        value={userProfile.goal}
                        onChange={(e) => handleProfileChange('goal', e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mb-4"
                        required
                      >
                        <option value="" disabled>Select your goal</option>
                        <option value="Weight Loss">Weight Loss</option>
                        <option value="Strength Gain">Strength Gain</option>
                        <option value="Muscle Building">Muscle Building</option>
                        <option value="Endurance">Endurance</option>
                        <option value="Flexibility">Flexibility</option>
                        <option value="General Fitness">General Fitness</option>
                      </select>
                    ) : (
                      <div className="text-xl font-bold mb-4">{userProfile.goal}</div>
                    )}

                    <div className="mt-4 p-4 bg-gray-900 rounded-xl">
                      <div className="text-center">
                        <div className="text-sm text-gray-400">Member Since</div>
                        <div className="text-2xl font-bold">{userProfile.memberSince}</div>
                      </div>
                    </div>
                  </div>

                  {/* Diet Preferences */}
                  <div className="bg-black border border-gray-800 rounded-2xl p-6 shadow-xl md:col-span-2">
                    <h3 className="text-lg font-bold mb-4 flex items-center">
                      <Utensils className="mr-2" size={18} /> Diet Preferences
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Diet Type</label>
                        {editMode ? (
                          <select 
                            value={fitnessMetrics.dietType}
                            onChange={(e) => handleMetricsChange('dietType', e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                          >
                            <option value="" disabled>Select Diet Type</option>
                            <option>Standard</option>
                            <option>Vegetarian</option>
                            <option>Vegan</option>
                            <option>Keto</option>
                            <option>Paleo</option>
                            <option>Mediterranean</option>
                          </select>
                        ) : (
                          <div className="text-lg">{fitnessMetrics.dietType || 'Standard'}</div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Meals Per Day</label>
                        {editMode ? (
                          <select 
                            value={fitnessMetrics.mealsPerDay}
                            onChange={(e) => handleMetricsChange('mealsPerDay', e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                          >
                            <option value="" disabled>Select Meals</option>
                            <option>3</option>
                            <option>4</option>
                            <option>5</option>
                            <option>6</option>
                          </select>
                        ) : (
                          <div className="text-lg">{fitnessMetrics.mealsPerDay || '3'}</div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Water Intake</label>
                        {editMode ? (
                          <input
                            type="number"
                            value={fitnessMetrics.waterIntake}
                            onChange={(e) => handleMetricsChange('waterIntake', e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                            placeholder="Daily water intake in liters"
                          />
                        ) : (
                          <div className="text-lg">{fitnessMetrics.waterIntake} L</div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Allergies/Restrictions</label>
                        {editMode ? (
                          <input
                            type="text"
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                            placeholder="List any allergies..."
                          />
                        ) : (
                          <div className="text-gray-300">None reported</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* METRICS SECTION */}
            {activeSection === 'metrics' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold">Fitness Metrics</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Activity Metrics */}
                  <div className="bg-black border border-gray-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-lg font-bold mb-4 flex items-center">
                      <Flame className="mr-2" size={18} /> Activity
                    </h3>
                    {renderMetricInput('Calories Burned', fitnessMetrics.caloriesBurned, 'caloriesBurned', 'kcal')}
                    {renderMetricInput('Workouts Completed', fitnessMetrics.workoutsCompleted, 'workoutsCompleted')}
                    {renderMetricInput('Hours Trained', fitnessMetrics.hoursTrained, 'hoursTrained', 'hrs')}
                    {renderMetricInput('Active Minutes/Day', fitnessMetrics.activeMinutes, 'activeMinutes', 'min')}
                    {renderMetricInput('Daily Steps', fitnessMetrics.steps, 'steps')}
                  </div>

                  {/* Body Composition */}
                  <div className="bg-black border border-gray-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-lg font-bold mb-4 flex items-center">
                      <Dumbbell className="mr-2" size={18} /> Body Composition
                    </h3>
                    {renderMetricInput('Weight Loss', fitnessMetrics.weightLoss, 'weightLoss', 'kg')}
                    {renderMetricInput('Strength Gain', fitnessMetrics.strengthGain, 'strengthGain', '%')}
                    {renderMetricInput('Body Fat %', fitnessMetrics.bodyFat, 'bodyFat', '%')}
                    {renderMetricInput('Muscle Mass', fitnessMetrics.muscleMass, 'muscleMass', 'kg')}
                    {renderMetricInput('Current Streak', fitnessMetrics.currentStreak, 'currentStreak', 'days')}
                  </div>

                  {/* Health Metrics */}
                  <div className="bg-black border border-gray-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-lg font-bold mb-4 flex items-center">
                      <HeartPulse className="mr-2" size={18} /> Health
                    </h3>
                    {renderMetricInput('Avg Heart Rate', fitnessMetrics.avgHeartRate, 'avgHeartRate', 'bpm')}
                    {renderMetricInput('Resting Heart Rate', fitnessMetrics.restingHeartRate, 'restingHeartRate', 'bpm')}
                    {renderMetricInput('Sleep Hours', fitnessMetrics.sleepHours, 'sleepHours', 'hrs')}
                    {renderMetricInput('VO2 Max', fitnessMetrics.vo2Max, 'vo2Max')}
                    {renderMetricInput('Water Intake', fitnessMetrics.waterIntake, 'waterIntake', 'L')}
                  </div>
                </div>
              </div>
            )}

            {/* GOALS SECTION */}
            {activeSection === 'goals' && (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Fitness Goals</h2>
                  {editMode && (
                    <button
                      onClick={addNewGoal}
                      className="px-4 py-2 rounded-lg flex items-center"
                      style={{ backgroundColor: getColorValue(accentColor) }}
                    >
                      + Add New Goal
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {fitnessGoals.map((goal) => (
                    <div key={goal.id} className="bg-black border border-gray-800 rounded-2xl p-6 shadow-xl">
                      <div className="flex justify-between items-start mb-4">
                        {editMode ? (
                          <input
                            type="text"
                            value={goal.name}
                            onChange={(e) => handleGoalChange(goal.id, 'name', e.target.value)}
                            className="text-xl font-bold bg-transparent border-b border-gray-600"
                            style={{ color: getColorValue(accentColor) }}
                          />
                        ) : (
                          <h3 className="text-xl font-bold" style={{ color: getColorValue(accentColor) }}>
                            {goal.name}
                          </h3>
                        )}

                        {editMode && (
                          <button
                            onClick={() => removeGoal(goal.id)}
                            className="text-red-500 hover:text-red-400"
                          >
                            ✕
                          </button>
                        )}
                      </div>

                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-gray-400 mb-1">Current</label>
                            {editMode ? (
                              <input
                                type="text"
                                value={goal.current}
                                onChange={(e) => handleGoalChange(goal.id, 'current', e.target.value)}
                                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2"
                              />
                            ) : (
                              <div className="text-lg font-bold">{goal.current}</div>
                            )}
                          </div>
                          <div>
                            <label className="block text-sm text-gray-400 mb-1">Target</label>
                            {editMode ? (
                              <input
                                type="text"
                                value={goal.target}
                                onChange={(e) => handleGoalChange(goal.id, 'target', e.target.value)}
                                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2"
                              />
                            ) : (
                              <div className="text-lg font-bold">{goal.target}</div>
                            )}
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm text-gray-400 mb-1">
                            <span>Progress</span>
                            <span>{goal.progress}%</span>
                          </div>
                          <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${goal.progress}%`,
                                backgroundColor: getColorValue(accentColor)
                              }}
                            />
                          </div>
                        </div>

                        {editMode && (
                          <div>
                            <label className="block text-sm text-gray-400 mb-1">Progress (%)</label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={goal.progress}
                              onChange={(e) => handleGoalChange(goal.id, 'progress', parseInt(e.target.value))}
                              className="w-full"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* BODY MEASUREMENTS SECTION */}
            {activeSection === 'body' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold">Detailed Body Measurements</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'Waist', value: fitnessMetrics.waistCircumference, field: 'waistCircumference', unit: 'cm' },
                    { label: 'Hips', value: fitnessMetrics.hipCircumference, field: 'hipCircumference', unit: 'cm' },
                    { label: 'Shoulders', value: fitnessMetrics.shoulderCircumference, field: 'shoulderCircumference', unit: 'cm' },
                    { label: 'Chest', value: fitnessMetrics.chestCircumference, field: 'chestCircumference', unit: 'cm' },
                    { label: 'Arms', value: fitnessMetrics.armCircumference, field: 'armCircumference', unit: 'cm' },
                    { label: 'Thighs', value: fitnessMetrics.thighCircumference, field: 'thighCircumference', unit: 'cm' },
                    { label: 'BMI', value: calculateBMI(), field: '', unit: '', readonly: true },
                    { label: 'W/H Ratio', value: (fitnessMetrics.waistCircumference / fitnessMetrics.hipCircumference).toFixed(2), field: '', unit: '', readonly: true },
                  ].map((measurement, index) => (
                    <div key={index} className="bg-black border border-gray-800 rounded-2xl p-6 shadow-xl text-center">
                      <div className="text-lg font-bold mb-2">{measurement.label}</div>
                      {editMode && !measurement.readonly ? (
                        <input
                          type="number"
                          value={measurement.value}
                          onChange={(e) => handleMetricsChange(measurement.field, e.target.value)}
                          className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-center text-2xl font-bold"
                        />
                      ) : (
                        <div className="text-3xl font-bold" style={{ color: getColorValue(accentColor) }}>
                          {measurement.value}
                        </div>
                      )}
                      <div className="text-sm text-gray-400 mt-2">{measurement.unit}</div>
                    </div>
                  ))}
                </div>

                {/* Save and Logout Buttons */}
                <div className="flex justify-center gap-4 mt-8">
                  <button
                    onClick={handleSave}
                    disabled={saveStatus.loading}
                    className="px-8 py-3 rounded-lg font-bold text-white transition duration-300 flex items-center gap-2"
                    style={{ backgroundColor: '#ef4444' }}
                  >
                    {saveStatus.loading ? 'Saving...' : 'Save Profile'}
                  </button>
                  <button
                    onClick={handleLogout}
                    className="px-8 py-3 rounded-lg font-bold text-white bg-gray-700 hover:bg-gray-600 transition duration-300 flex items-center gap-2"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </main>

          {/* Edit Mode Instructions */}
          {false && (
            <div className="fixed bottom-4 right-4 bg-black border border-gray-800 border border-gray-700 rounded-lg p-4 shadow-xl max-w-sm">
              <div className="flex items-center mb-2">
                <Lightbulb className="mr-2" size={18} />
                <h4 className="font-bold">Edit Mode Active</h4>
              </div>
              <p className="text-sm text-gray-400">
                Click on any field to edit. Don't forget to save your changes when done!
              </p>
            </div>
          )}

          {showAuthModal && (
            <AuthModal
              type={authType}
              onClose={() => setShowAuthModal(false)}
              onSuccess={handleAuthSuccess}
              onSwitch={setAuthType}
            />
          )}
        </div>
      </>
    );
  };

  export default FitnessProfilePage;
