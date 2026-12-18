import { useState, useEffect } from 'react';
import { 
  ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon,
  Dumbbell, Flame, Target, Clock
} from 'lucide-react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_BASE_URL = 'http://localhost:5000/api';

const Schedule = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [schedule, setSchedule] = useState({});
  const [userWorkouts, setUserWorkouts] = useState([]);
  const [showWorkoutSelector, setShowWorkoutSelector] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState('');
  const [loading, setLoading] = useState(false);

  // Calendar ke liye months and days
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  useEffect(() => {
    fetchUserWorkouts();
    fetchSchedule();
  }, []);

  // Fetch user ke banaye hue workouts
  const fetchUserWorkouts = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const userEmail = currentUser.email || 'guest';
      
      // First load from localStorage
      const localWorkouts = localStorage.getItem(`userWorkouts_${userEmail}`);
      if (localWorkouts) {
        try {
          const workouts = JSON.parse(localWorkouts);
          const formattedWorkouts = [
            { id: 'rest', name: 'Rest Day', duration: 0, calories: 0 },
            ...workouts.map(w => ({
              id: w._id,
              name: w.name,
              duration: w.totalDuration || 0,
              calories: w.totalCalories || 0
            }))
          ];
          setUserWorkouts(formattedWorkouts);
          return;
        } catch (error) {
          console.error('Error parsing local workouts', error);
        }
      }

      const token = localStorage.getItem('accessToken');
      if (token) {
        try {
          const response = await axios.get(`${API_BASE_URL}/workouts`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (response.data.success) {
            const workouts = [
              { id: 'rest', name: 'Rest Day', duration: 0, calories: 0 },
              ...response.data.data.map(w => ({
                id: w._id,
                name: w.name,
                duration: w.totalDuration || 0,
                calories: w.totalCalories || 0
              }))
            ];
            setUserWorkouts(workouts);
            return;
          }
        } catch (error) {
          console.error('API fetch failed', error);
        }
      }
      
      // Fallback: Show only Rest Day if no workouts
      setUserWorkouts([{ id: 'rest', name: 'Rest Day', duration: 0, calories: 0 }]);
    } catch (error) {
      console.error("Error fetching workouts", error);
      setUserWorkouts([{ id: 'rest', name: 'Rest Day', duration: 0, calories: 0 }]);
    }
  };

  // Fetch existing schedule
  const fetchSchedule = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const userEmail = currentUser.email || 'guest';
      
      // First load from localStorage
      const localSchedule = localStorage.getItem(`userSchedule_${userEmail}`);
      if (localSchedule) {
        try {
          const scheduleArray = JSON.parse(localSchedule);
          const scheduleObj = {};
          scheduleArray.forEach(item => {
            scheduleObj[item.date] = item;
          });
          setSchedule(scheduleObj);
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
      if (response.data.success) {
        const scheduleObj = {};
        response.data.data.forEach(item => {
          scheduleObj[item.date] = item;
        });
        setSchedule(scheduleObj);
      }
    } catch (error) {
      console.error("Error fetching schedule", error);
    }
  };

  // Calendar ke liye days generate karo
  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay(); // 0 = Sunday, 1 = Monday
    
    // Adjust for Monday as first day
    const startOffset = startingDay === 0 ? 6 : startingDay - 1;
    
    const days = [];
    
    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = 0; i < startOffset; i++) {
      days.push({
        day: prevMonthLastDay - startOffset + i + 1,
        currentMonth: false,
        date: new Date(year, month - 1, prevMonthLastDay - startOffset + i + 1)
      });
    }
    
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        day: i,
        currentMonth: true,
        date: new Date(year, month, i)
      });
    }
    
    // Next month days (to complete 6 rows = 42 days)
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        day: i,
        currentMonth: false,
        date: new Date(year, month + 1, i)
      });
    }
    
    return days;
  };

  // Date ko YYYY-MM-DD format mein convert karo
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Date click handler
  const handleDateClick = (date) => {
    setSelectedDate(date);
    const dateStr = formatDate(date);
    
    // Agar already scheduled hai to usko select karo
    if (schedule[dateStr]) {
      setSelectedWorkout(schedule[dateStr].workoutId);
    } else {
      setSelectedWorkout('');
    }
    
    setShowWorkoutSelector(true);
  };

  // Schedule save karo
  const handleSaveSchedule = async () => {
    if (!selectedDate || !selectedWorkout) return;
    
    setLoading(true);
    const dateStr = formatDate(selectedDate);
    const workout = userWorkouts.find(w => w.id.toString() === selectedWorkout.toString());
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const userEmail = currentUser.email || 'guest';
    
    const newScheduleEntry = {
      date: dateStr,
      workoutId: selectedWorkout,
      workoutName: workout.name,
      duration: workout.duration,
      calories: workout.calories,
      completed: false
    };
    
    try {
      // Save to localStorage first
      const existingSchedule = JSON.parse(localStorage.getItem(`userSchedule_${userEmail}`) || '[]');
      const updatedSchedule = existingSchedule.filter(s => s.date !== dateStr);
      updatedSchedule.push(newScheduleEntry);
      localStorage.setItem(`userSchedule_${userEmail}`, JSON.stringify(updatedSchedule));
      
      setSchedule(prev => ({
        ...prev,
        [dateStr]: newScheduleEntry
      }));
      
      // Try API save
      const token = localStorage.getItem('accessToken');
      if (token) {
        try {
          await axios.post(`${API_BASE_URL}/schedule`, newScheduleEntry, {
            headers: { Authorization: `Bearer ${token}` }
          });
        } catch (error) {
          console.error('API save failed, but saved locally', error);
        }
      }
      
      setShowWorkoutSelector(false);
      toast.success('Schedule saved successfully!', {
        position: 'top-right',
        autoClose: 3000,
        theme: 'dark'
      });
      
    } catch (error) {
      console.error("Error saving schedule", error);
      toast.error('Failed to save schedule.', {
        position: 'top-right',
        autoClose: 3000,
        theme: 'dark'
      });
    } finally {
      setLoading(false);
    }
  };

  // Month change handlers
  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };
  
  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  // Check if date is today
  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 font-inter">
      <ToastContainer />
      <div className="container mx-auto p-4 md:p-6">
        {/* Main Heading */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white flex items-center">
            <CalendarIcon className="mr-3 text-blue-400" size={28} />
            Workout Schedule Planner
          </h1>
          <p className="text-gray-400 mt-1">Plan your workouts for the month</p>
        </div>

        {/* Calendar Section */}
        <div className="glass-effect rounded-xl p-6 shadow-lg mb-8">
          {/* Calendar Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h2>
            <div className="flex gap-2">
              <button 
                onClick={prevMonth}
                className="p-2 hover:bg-gray-800 rounded-lg transition"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={nextMonth}
                className="p-2 hover:bg-gray-800 rounded-lg transition"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Week Days Header */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {weekDays.map(day => (
              <div key={day} className="text-center text-sm font-medium text-gray-400">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {getDaysInMonth().map((day, index) => {
              const dateStr = formatDate(day.date);
              const scheduledWorkout = schedule[dateStr];
              const isSelected = selectedDate && day.date.toDateString() === selectedDate.toDateString();
              
              return (
                <div
                  key={index}
                  onClick={() => day.currentMonth && handleDateClick(day.date)}
                  className={`
                    min-h-[100px] p-2 rounded-lg border cursor-pointer transition
                    ${day.currentMonth 
                      ? 'bg-gray-900/50 border-gray-800 hover:border-blue-500' 
                      : 'bg-gray-900/20 border-gray-800/50 text-gray-600'}
                    ${isToday(day.date) ? 'ring-2 ring-blue-500' : ''}
                    ${isSelected ? 'border-blue-500 bg-blue-900/20' : ''}
                    ${scheduledWorkout ? 'border-l-4 border-l-green-500' : ''}
                  `}
                >
                  <div className="flex justify-between items-start">
                    <span className={`text-sm ${day.currentMonth ? 'text-gray-300' : 'text-gray-600'}`}>
                      {day.day}
                    </span>
                    {scheduledWorkout && (
                      <span className="text-xs bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded">
                        {scheduledWorkout.duration}min
                      </span>
                    )}
                  </div>
                  
                  {scheduledWorkout && (
                    <div className="mt-2">
                      <div className="text-xs font-medium text-white truncate">
                        {scheduledWorkout.workoutName}
                      </div>
                      <div className="flex items-center mt-1 text-orange-400">
                        <Flame size={10} className="mr-0.5" />
                        <span className="text-xs">{scheduledWorkout.calories}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-effect rounded-xl p-4 shadow-lg">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center mr-3">
                <Target size={20} className="text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Planned Workouts</p>
                <p className="text-xl font-bold text-white">
                  {Object.keys(schedule).length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="glass-effect rounded-xl p-4 shadow-lg">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-green-900/30 flex items-center justify-center mr-3">
                <Clock size={20} className="text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Total Minutes</p>
                <p className="text-xl font-bold text-white">
                  {Object.values(schedule).reduce((acc, curr) => acc + (curr.duration || 0), 0)}
                </p>
              </div>
            </div>
          </div>
          
          <div className="glass-effect rounded-xl p-4 shadow-lg">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-orange-900/30 flex items-center justify-center mr-3">
                <Flame size={20} className="text-orange-400" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Total Calories</p>
                <p className="text-xl font-bold text-white">
                  {Object.values(schedule).reduce((acc, curr) => acc + (curr.calories || 0), 0)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Workout Selector Modal */}
      {showWorkoutSelector && selectedDate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="w-full max-w-md rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">
                Plan for {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </h3>
              <button
                onClick={() => setShowWorkoutSelector(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Select Workout</label>
                <select
                  value={selectedWorkout}
                  onChange={(e) => setSelectedWorkout(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
                >
                  <option value="" disabled>Choose a workout...</option>
                  {userWorkouts.map(workout => (
                    <option key={workout.id} value={workout.id}>
                      {workout.name} ({workout.duration}min • {workout.calories}cal)
                    </option>
                  ))}
                </select>
              </div>

              {selectedWorkout && (
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  {userWorkouts.find(w => w.id.toString() === selectedWorkout.toString())?.name === 'Rest Day' ? (
                    <p className="text-center text-gray-300">😴 Rest day - Take time to recover</p>
                  ) : (
                    <>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Duration:</span>
                        <span className="text-white font-medium">
                          {userWorkouts.find(w => w.id.toString() === selectedWorkout.toString())?.duration} minutes
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Calories:</span>
                        <span className="text-orange-400 font-medium">
                          {userWorkouts.find(w => w.id.toString() === selectedWorkout.toString())?.calories} cal
                        </span>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setShowWorkoutSelector(false)}
                className="px-4 py-2 rounded-lg border border-gray-700 text-gray-200 hover:bg-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSchedule}
                disabled={!selectedWorkout || loading}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save to Schedule'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;