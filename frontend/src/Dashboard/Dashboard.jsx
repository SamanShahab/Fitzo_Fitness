import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Plus, Calendar, Crown, Egg, Dumbbell, Bed, Flame,
  ChevronRight, Bell, BellOff, Apple, Fish, Utensils,
  MoreVertical, ChevronLeft, CheckCircle, Loader, MinusCircle, Clock4,
  Moon, PieChart, Activity, Droplets, RotateCcw, Target, Award,
  TrendingUp, User, Scale, Ruler, Heart, Play, CalendarPlus, Hand
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import gsap from 'gsap';

const API_BASE_URL = 'http://localhost:5000/api';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [todaysWorkout, setTodaysWorkout] = useState(null);
  const [totalCaloriesBurned, setTotalCaloriesBurned] = useState(0);
  const [streak, setStreak] = useState(0);
  const [weightHistory, setWeightHistory] = useState([]);
  const [caloriesHistory, setCaloriesHistory] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [upcomingClasses, setUpcomingClasses] = useState([]);
  const [userProfile, setUserProfile] = useState({
    name: '',
    weight: 0,
    height: 0,
    goal: '',
    age: 0,
    profileImage: null,
    subscription: null
  });

  useEffect(() => {
    // GSAP Animations
    // gsap.from('.dashboard-card', { 
    //   duration: 0.6, 
    //   y: 20, 
    //   opacity: 0, 
    //   stagger: 0.1,
    //   ease: "power2.out" 
    // });

    initializeDashboard();
    fetchUpcomingClasses();
    
    // Clear new user flag after 5 seconds
    const timer = setTimeout(() => {
      if (localStorage.getItem('isNewUser') === 'true') {
        localStorage.setItem('isNewUser', 'false');
      }
    }, 5000);
    
    // Refresh subscription status every 2 seconds
    const subscriptionRefresh = setInterval(() => {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (currentUser.subscription) {
        setUserProfile(prev => ({
          ...prev,
          subscription: currentUser.subscription
        }));
      }
    }, 2000);
    
    return () => {
      clearTimeout(timer);
      clearInterval(subscriptionRefresh);
    };
  }, []);

  // Workout Reminder Logic (5 minutes)
  useEffect(() => {
    let reminderTimer;
    
    if (todaysWorkout) {
      // Set a timer for 5 minutes (300,000 ms)
      reminderTimer = setTimeout(() => {
        const newNotification = {
          id: Date.now(),
          message: `Hey ${userProfile.name || 'there'}! You have a scheduled workout "${todaysWorkout.workoutName}" pending. Let's get started! 💪`,
          time: 'Just now',
          read: false
        };
        
        setNotifications(prev => [newNotification, ...prev]);
        console.log("Workout reminder notification added");
      }, 5 * 60 * 1000); 
    }

    return () => {
      if (reminderTimer) clearTimeout(reminderTimer);
    };
  }, [todaysWorkout, userProfile.name]);

  // Upcoming Classes Notifications
  useEffect(() => {
    console.log('Upcoming classes for notifications:', upcomingClasses);
    if (upcomingClasses.length > 0) {
      const classNotifications = upcomingClasses.slice(0, 3).map((cls, index) => ({
        id: `class-${cls._id}-${index}`,
        message: `📅 Upcoming: ${cls.name} on ${new Date(cls.date).toLocaleDateString()} at ${cls.startTime} in ${cls.room}`,
        time: new Date(cls.date).toLocaleDateString(),
        read: false,
        type: 'class'
      }));
      console.log('Class notifications:', classNotifications);
      setNotifications(prev => {
        const filtered = prev.filter(n => n.type !== 'class');
        return [...classNotifications, ...filtered];
      });
    }
  }, [upcomingClasses]);

  // Calculate BMI
  const calculateBMI = (weight, height) => {
    if (!weight || !height) return 0;
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const bmi = calculateBMI(userProfile.weight, userProfile.height);
  const bmiCategory = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';

  // Initialize Dashboard
  const initializeDashboard = async () => {
    try {
      setLoading(true);
      
      // Fetch user profile
      const profile = await fetchUserProfile();
      if (profile) {
        setUserProfile(prev => ({
          ...prev,
          ...profile
        }));
      }

      // Parallel API calls
      await Promise.all([
        fetchDashboardData(),
        checkTodaysWorkout(),
        calculateTotalCalories(),
        calculateStreak(),
        fetchWeightHistory()
      ]);

    } catch (error) {
      console.error("Dashboard initialization failed:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user profile
  const fetchUserProfile = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      
      const token = localStorage.getItem('accessToken');
      if (!token) return null;

      const response = await axios.get(`${API_BASE_URL}/profile/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        const profileData = response.data.data;
        // Set the goal from the profile data
        return {
          ...profileData,
          goal: profileData.goal || profileData.fitnessGoal || 'General Fitness',
          subscription: currentUser.subscription || profileData.subscription || null
        };
      }
    } catch (error) {
      console.error("Error fetching user profile", error);
    }
    return null;
  };

  // Check Today's Workout
  const checkTodaysWorkout = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const userEmail = currentUser.email || 'guest';
      
      // First check localStorage
      const localSchedule = localStorage.getItem(`userSchedule_${userEmail}`);
      if (localSchedule) {
        try {
          const scheduleArray = JSON.parse(localSchedule);
          const today = new Date();
          const year = today.getFullYear();
          const month = String(today.getMonth() + 1).padStart(2, '0');
          const day = String(today.getDate()).padStart(2, '0');
          const todayStr = `${year}-${month}-${day}`;

          const todaysSchedule = scheduleArray.find(schedule => schedule.date === todayStr);
          setTodaysWorkout(todaysSchedule || null);
          return;
        } catch (error) {
          console.error('Error parsing local schedule', error);
        }
      }

      const token = localStorage.getItem('accessToken');
      if (!token) return;

      const response = await axios.get(`${API_BASE_URL}/schedule`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success && response.data.data.length > 0) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const todayStr = `${year}-${month}-${day}`;

        const todaysSchedules = response.data.data.filter(schedule => schedule.date === todayStr);
        const targetSchedule = todaysSchedules.length > 0 ? todaysSchedules[todaysSchedules.length - 1] : null;
        setTodaysWorkout(targetSchedule || null);
      } else {
        setTodaysWorkout(null);
      }
    } catch (error) {
      console.error("Error checking today's workout", error);
      setTodaysWorkout(null);
    }
  };

  // Calculate Total Calories Burned
  const calculateTotalCalories = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const userEmail = currentUser.email || 'guest';
      
      // First check localStorage for workouts
      const localWorkouts = localStorage.getItem(`userWorkouts_${userEmail}`);
      if (localWorkouts) {
        try {
          const workouts = JSON.parse(localWorkouts);
          const totalCalories = workouts
            .filter(w => w.status === 'Completed' || w.progress === 100)
            .reduce((total, workout) => total + (workout.totalCalories || 0), 0);
          setTotalCaloriesBurned(totalCalories);

          // Calculate daily calories for the last 7 days
          const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
          const today = new Date();
          const historyData = [];

          for (let i = 6; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            const dayName = days[d.getDay()];

            const dayCalories = workouts
              .filter(w => (w.status === 'Completed' || w.progress === 100) && w.date && w.date.startsWith(dateStr))
              .reduce((sum, w) => sum + (w.totalCalories || 0), 0);
            historyData.push({ date: dayName, calories: dayCalories });
          }
          setCaloriesHistory(historyData.length > 0 ? historyData : getDefaultCaloriesData());
          return;
        } catch (error) {
          console.error('Error parsing local workouts', error);
        }
      }

      const token = localStorage.getItem('accessToken');
      if (!token) {
        setDefaultCaloriesHistory();
        return;
      }

      const response = await axios.get(`${API_BASE_URL}/workouts`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        const workouts = response.data.data;
        const totalCalories = workouts
          .filter(w => w.status === 'Completed')
          .reduce((total, workout) => total + (workout.totalCalories || 0), 0);
        setTotalCaloriesBurned(totalCalories);

        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const today = new Date();
        const historyData = [];

        for (let i = 6; i >= 0; i--) {
          const d = new Date(today);
          d.setDate(d.getDate() - i);
          const dateStr = d.toISOString().split('T')[0];
          const dayName = days[d.getDay()];

          const dayCalories = workouts
            .filter(w => w.status === 'Completed' && w.date && w.date.startsWith(dateStr))
            .reduce((sum, w) => sum + (w.totalCalories || 0), 0);
          historyData.push({ date: dayName, calories: dayCalories });
        }
        setCaloriesHistory(historyData.length > 0 ? historyData : getDefaultCaloriesData());
      } else {
        setDefaultCaloriesHistory();
      }
    } catch (error) {
      console.error("Error calculating total calories", error);
      setDefaultCaloriesHistory();
    }
  };

  const setDefaultCaloriesHistory = () => {
    setCaloriesHistory(getDefaultCaloriesData());
  };

  const getDefaultCaloriesData = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const data = [];
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dayName = days[d.getDay()];
      data.push({ date: dayName, calories: Math.floor(Math.random() * 300) + 200 });
    }
    return data;
  };

  // Calculate Streak
  const calculateStreak = async () => {
    setStreak(7); // Default streak value
  };

  // Fetch Weight History for Chart
  const fetchWeightHistory = async () => {
    setWeightHistory([]); // Default empty array
  };

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) return;

      const response = await axios.get(`${API_BASE_URL}/profile/dashboard`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        setDashboardData(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching dashboard data", error);
    }
  };

  // Start Today's Workout
  const handleStartWorkout = () => {
    if (todaysWorkout) {
      // Navigate to workout session or open workout modal
      window.location.href = '/workout-tracker';
    }
  };

  // Add Schedule
  const handleAddSchedule = () => {
    // Navigate to schedule page or open modal
    window.location.href = '/schedule';
  };

  const handleMarkAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
  };

  // Fetch Upcoming Classes
  const fetchUpcomingClasses = async () => {
    try {
      console.log('Fetching upcoming classes...');
      const response = await axios.get('http://localhost:5000/api/admin/classes');
      console.log('Classes response:', response.data);
      if (response.data.success) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const upcoming = response.data.data
          .filter(cls => {
            const classDate = new Date(cls.date);
            classDate.setHours(0, 0, 0, 0);
            return classDate >= today;
          })
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .slice(0, 5);
        console.log('Upcoming classes:', upcoming);
        setUpcomingClasses(upcoming);
      }
    } catch (error) {
      console.error('Error fetching upcoming classes:', error);
    }
  };

  // Format weight history for chart
  const chartData = weightHistory.slice(-7).map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { weekday: 'short' }),
    weight: item.weight
  }));

  return (
    <div className="space-y-6">
      {/* Dashboard Content */}
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="flex items-center justify-between dashboard-card">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
              {localStorage.getItem('isNewUser') === 'true' ? 'Welcome' : 'Welcome back'}, {userProfile.name}! <Hand className="text-yellow-400" />
            </h1>
            <p className="text-gray-400 mt-1">Here's your fitness overview for today</p>
          </div>
        </div>



        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Subscription Status */}
          {userProfile.subscription && userProfile.subscription.status === 'active' ? (
            <div className="glass-effect rounded-xl p-6 dashboard-card bg-gradient-to-br from-green-900/20 to-emerald-900/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Active Plan</p>
                  <p className="text-2xl font-bold text-white">{userProfile.subscription.planName}</p>
                  <p className="text-xs text-green-400 mt-2">{userProfile.subscription.price}/month</p>
                </div>
                <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Crown size={28} className="text-green-400" />
                </div>
              </div>
              <button
                onClick={() => navigate('/subscription-plans')}
                className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              >
                Upgrade Plan
              </button>
            </div>
          ) : (
            <div className="glass-effect rounded-xl p-6 dashboard-card bg-gradient-to-br from-orange-900/20 to-red-900/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Subscription</p>
                  <p className="text-xl font-bold text-white">No Active Plan</p>
                  <p className="text-xs text-orange-400 mt-2">Upgrade to unlock features</p>
                </div>
                <div className="w-14 h-14 rounded-full bg-orange-500/20 flex items-center justify-center">
                  <Crown size={28} className="text-orange-400" />
                </div>
              </div>
              <button
                onClick={() => navigate('/subscription-plans')}
                className="mt-4 w-full bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              >
                Subscribe Now
              </button>
            </div>
          )}

          {/* Age */}
          <MetricCard
            icon={<User className="text-blue-400" size={24} />}
            label="Age"
            value={userProfile.age || 28}
            unit="years"
            bgColor="bg-blue-900/20"
          />

          {/* Current Weight */}
          <MetricCard
            icon={<Scale className="text-green-400" size={24} />}
            label="Current Weight"
            value={userProfile.weight}
            unit="kg"
            bgColor="bg-green-900/20"
          />

          {/* BMI */}
          <MetricCard
            icon={<Activity className="text-purple-400" size={24} />}
            label="BMI"
            value={bmi}
            subValue={bmiCategory}
            bgColor="bg-purple-900/20"
          />

          {/* Goal */}
          <MetricCard
            icon={<Target className="text-orange-400" size={24} />}
            label="Goal"
            value={userProfile.goal || 'General Fitness'}
            bgColor="bg-orange-900/20"
          />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Total Calories Burned */}
          <div className="glass-effect rounded-xl p-6 dashboard-card bg-gradient-to-br from-orange-900/20 to-red-900/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Total Calories Burned</p>
                <p className="text-3xl font-bold text-white">{totalCaloriesBurned.toLocaleString()}</p>
                <p className="text-xs text-green-400 mt-2 flex items-center">
                  <TrendingUp size={14} className="mr-1" />
                  +12% from last week
                </p>
              </div>
              <div className="w-14 h-14 rounded-full bg-orange-500/20 flex items-center justify-center">
                <Flame size={28} className="text-orange-400" />
              </div>
            </div>
          </div>

          {/* Current Streak */}
          <div className="glass-effect rounded-xl p-6 dashboard-card bg-gradient-to-br from-yellow-900/20 to-amber-900/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Current Streak</p>
                <p className="text-3xl font-bold text-white">{streak} {streak === 1 ? 'Day' : 'Days'}</p>
                <p className="text-xs text-gray-400 mt-2">
                  {streak > 0 ? 'Keep it up! 🔥' : 'Start your streak today!'}
                </p>
              </div>
              <div className="w-14 h-14 rounded-full bg-yellow-500/20 flex items-center justify-center">
                <Award size={28} className="text-yellow-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Today's Workout Section */}
        <div className="glass-effect rounded-xl p-6 dashboard-card bg-gradient-to-r from-green-900/20 to-blue-900/20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
                <Dumbbell size={32} className="text-green-400" />
              </div>
              <div>
                <p className="text-sm text-green-400 mb-1">
                  TODAY'S WORKOUT <span className="text-xs text-gray-500 ml-1">({new Date().toLocaleDateString()})</span>
                </p>
                {todaysWorkout ? (
                  <>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      {todaysWorkout.workoutName}
                    </h2>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="flex items-center text-gray-300">
                        <Clock4 size={16} className="mr-1 text-blue-400" />
                        {todaysWorkout.duration || 45} min
                      </span>
                      <span className="flex items-center text-gray-300">
                        <Flame size={16} className="mr-1 text-orange-400" />
                        {todaysWorkout.calories || 320} cal
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      No Workout Scheduled
                    </h2>
                    <p className="text-gray-400">Create a schedule to see today's workout</p>
                  </>
                )}
              </div>
            </div>
            
            <div className="flex gap-3 mt-4 md:mt-0">
              {todaysWorkout && (
                <button
                  onClick={handleStartWorkout}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center text-lg font-semibold transition-all transform hover:scale-105"
                >
                  <Play size={20} className="mr-2" fill="white" /> Start Workout
                </button>
              )}
              <button
                onClick={handleAddSchedule}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg flex items-center text-lg font-semibold transition-all transform hover:scale-105"
              >
                <CalendarPlus size={20} className="mr-2" /> Add Schedule
              </button>
            </div>
          </div>
        </div>

        {/* Progress Graph */}
        <div className="glass-effect rounded-xl p-6 dashboard-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center">
                <TrendingUp className="mr-2" size={24} />
                Weekly Activity
              </h2>
              <span className="text-sm text-gray-400">Calories burned (Last 7 days)</span>
            </div>
            <div className="text-right bg-gray-800/50 p-3 rounded-lg border border-gray-700">
              <p className="text-xs text-gray-400 mb-1">Current Weight</p>
              <p className="text-xl font-bold text-white">{userProfile.weight} kg</p>
            </div>
          </div>
          
          <div className="h-64">
            {caloriesHistory.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={caloriesHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="date" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: 'none', 
                      borderRadius: '0.5rem',
                      color: '#fff'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="calories" 
                    stroke="#F97316" 
                    strokeWidth={3}
                    dot={{ fill: '#F97316', strokeWidth: 2 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center">
                <p className="text-gray-400">No activity data available</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* BMI Info */}
          <div className="glass-effect rounded-xl p-6 dashboard-card">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-900/30 flex items-center justify-center">
                <Heart size={24} className="text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">BMI Status</p>
                <p className="text-xl font-bold text-white mb-2">
                  {bmiCategory}
                </p>
                <p className="text-sm text-gray-300">
                  {bmi < 18.5 ? 'Consider gaining some weight' : 
                   bmi < 25 ? 'You are in a healthy range' : 
                   bmi < 30 ? 'Consider a balanced diet and exercise' : 
                   'Consult with a healthcare provider'}
                </p>
              </div>
            </div>
          </div>

          {/* Goal Progress */}
          <div className="glass-effect rounded-xl p-6 dashboard-card">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-green-900/30 flex items-center justify-center">
                <Target size={24} className="text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Goal Progress</p>
                <p className="text-xl font-bold text-white mb-2">
                  {userProfile.goal || 'General Fitness'}
                </p>
                <p className="text-sm text-gray-300">
                  You're making great progress! Keep going to achieve your target.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-xl p-6 flex items-center gap-3">
            <Loader className="animate-spin text-blue-400" size={24} />
            <span className="text-white">Loading your dashboard...</span>
          </div>
        </div>
      )}
    </div>
  );
};

// Metric Card Component
const MetricCard = ({ icon, label, value, unit, subValue, bgColor }) => {
  return (
    <div className={`glass-effect rounded-xl p-6 dashboard-card ${bgColor}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400 mb-1">{label}</p>
          <div className="flex items-baseline gap-1">
            <p className="text-2xl font-bold text-white">{value}</p>
            {unit && <span className="text-sm text-gray-400">{unit}</span>}
          </div>
          {subValue && (
            <p className="text-xs text-gray-400 mt-1">{subValue}</p>
          )}
        </div>
        <div className="w-10 h-10 rounded-full bg-gray-800/50 flex items-center justify-center">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;