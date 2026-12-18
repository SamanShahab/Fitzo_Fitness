import { useEffect, useRef, useState } from 'react';
import { 
  Play, Flag, MapPin, Route, Gauge, History, Heart, Flame,
  Target, Dumbbell, Clock, CheckCircle, Award, TrendingUp,
  Plus, ChevronRight, Zap, Calendar, SkipForward, Pause,
  RotateCcw, BarChart3, Trophy, X, Save, Edit, Trash2,
  Search, Filter, MoreVertical, Activity, Watch, Footprints,
  Brain, Battery, Coffee, Moon, Sun, Wind, Sparkles,
  ChevronDown, ChevronUp, Circle, CircleDot, Grip, GripVertical,
  Weight, TrendingDown, TrendingUp as TrendUp, PersonStanding,
  Timer, Repeat, Zap as ZapIcon, Heart as HeartIcon,
  Shield, Sword, Target as TargetIcon, Star, Crown
} from 'lucide-react';
import gsap from 'gsap';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const WorkoutTracker = () => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const timerRef = useRef(null);
  
  const [workouts, setWorkouts] = useState([]);
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [activeSession, setActiveSession] = useState(null);
  const [showWorkoutModal, setShowWorkoutModal] = useState(false);
  const [showExerciseSelector, setShowExerciseSelector] = useState(false);
  const [loading, setLoading] = useState(true);
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [exerciseTimer, setExerciseTimer] = useState(0);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [totalCaloriesBurned, setTotalCaloriesBurned] = useState(0);
  const [workoutProgress, setWorkoutProgress] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('All');

  // Map exercise names to Lucide React icons
  const getExerciseIcon = (exerciseName, muscleGroup) => {
    const iconMap = {
      // Chest exercises
      'Bench Press': <Weight size={20} className="text-blue-400" />,
      'Push-ups': <Activity size={20} className="text-orange-400" />,
      'Chest': <Activity size={20} className="text-blue-400" />,
      
      // Leg exercises
      'Squats': <PersonStanding size={20} className="text-green-400" />,
      'Legs': <PersonStanding size={20} className="text-green-400" />,
      
      // Back exercises
      'Deadlifts': <GripVertical size={20} className="text-purple-400" />,
      'Pull-ups': <TrendUp size={20} className="text-purple-400" />,
      'Back': <GripVertical size={20} className="text-purple-400" />,
      
      // Cardio exercises
      'Running': <Footprints size={20} className="text-yellow-400" />,
      'Jumping Jacks': <Zap size={20} className="text-yellow-400" />,
      'Burpees': <ZapIcon size={20} className="text-red-400" />,
      'Mountain Climbers': <TrendUp size={20} className="text-yellow-400" />,
      'Cardio': <HeartIcon size={20} className="text-red-400" />,
      
      // Abs exercises
      'Plank': <Timer size={20} className="text-indigo-400" />,
      'Abs': <Timer size={20} className="text-indigo-400" />,
      
      // Full Body
      'Full Body': <Crown size={20} className="text-yellow-400" />,
    };
    
    // Try to find by exact name
    if (iconMap[exerciseName]) {
      return iconMap[exerciseName];
    }
    
    // Try to find by muscle group
    if (muscleGroup && iconMap[muscleGroup]) {
      return iconMap[muscleGroup];
    }
    
    // Default icon
    return <Dumbbell size={20} className="text-gray-400" />;
  };

  // Exercise library with Lucide icons
  const [exerciseLibrary, setExerciseLibrary] = useState([]);

  // State for creating a new workout
  const [newWorkout, setNewWorkout] = useState({
    name: '',
    goal: '',
    exercises: [],
    totalDuration: 0,
    totalCalories: 0
  });

  // Temporary state for exercise being configured
  const [editingExercise, setEditingExercise] = useState(null);



  // Calculate total calories burned from all completed workouts
  const calculateTotalCaloriesBurned = () => {
    return workouts
      .filter(w => w.status === 'Completed' || w.progress === 100)
      .reduce((total, workout) => {
        // Use stored totalCalories if available, otherwise calculate
        const workoutCalories = workout.totalCalories || calculateTotalCalories(workout);
        return total + workoutCalories;
      }, 0);
  };

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const userEmail = currentUser.email || 'guest';
    
    const savedProgress = localStorage.getItem(`workoutProgress_${userEmail}`);
    if (savedProgress) {
      setWorkoutProgress(JSON.parse(savedProgress));
    }
    
    // Load workouts from localStorage and add icons
    const savedWorkouts = localStorage.getItem(`userWorkouts_${userEmail}`);
    if (savedWorkouts) {
      try {
        const parsedWorkouts = JSON.parse(savedWorkouts);
        // Add icons back to exercises
        const workoutsWithIcons = parsedWorkouts.map(w => ({
          ...w,
          exercises: w.exercises.map(ex => ({
            ...ex,
            icon: getExerciseIcon(ex.name, ex.targetMuscle)
          }))
        }));
        setWorkouts(workoutsWithIcons);
      } catch (error) {
        console.error('Error loading saved workouts', error);
      }
    }
    
    fetchWorkouts();
    fetchExercises();
  }, []);

  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        const currentExercise = activeSession?.exercises[activeSession?.currentExerciseIndex];
        if (currentExercise?.duration) {
          setTimer(prev => {
            if (prev <= 1) {
              setIsTimerRunning(false);
              return 0;
            }
            return prev - 1;
          });
        } else {
          setExerciseTimer(prev => prev + 1);
        }
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isTimerRunning, activeSession]);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current || !window.L) return;
    const map = window.L.map(mapRef.current, {
      zoomControl: false,
      attributionControl: false,
    }).setView([24.8607, 67.0011], 12);
    window.L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO'
    }).addTo(map);
    mapInstanceRef.current = map;
    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  const fetchWorkouts = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const userEmail = currentUser.email || 'guest';
      
      // Always load from localStorage first
      const savedWorkouts = localStorage.getItem(`userWorkouts_${userEmail}`);
      if (savedWorkouts) {
        const parsedWorkouts = JSON.parse(savedWorkouts);
        const workoutsWithIcons = parsedWorkouts.map(w => ({
          ...w,
          exercises: w.exercises.map(ex => ({
            ...ex,
            icon: getExerciseIcon(ex.name, ex.targetMuscle)
          }))
        }));
        setWorkouts(workoutsWithIcons);
        setLoading(false);
        return;
      }
      
      // If no localStorage data, try API
      const token = localStorage.getItem('accessToken');
      if (!token) {
        setLoading(false);
        return;
      }
      
      const response = await axios.get(`${API_BASE_URL}/workouts`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success) {
        const apiWorkouts = response.data.data.map(w => ({
          ...w,
          status: w.status || 'Pending',
          progress: w.progress || 0,
          exercises: w.exercises.map(ex => ({
            ...ex,
            icon: getExerciseIcon(ex.name, ex.targetMuscle)
          }))
        }));
        setWorkouts(apiWorkouts);
        // Save to localStorage
        localStorage.setItem(`userWorkouts_${userEmail}`, JSON.stringify(apiWorkouts.map(w => ({
          ...w,
          exercises: w.exercises.map(e => {
            const { icon, ...rest } = e;
            return rest;
          })
        }))));
      }
    } catch (error) {
      console.error("Error fetching workouts", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchExercises = async () => {
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        // If no token, use default exercises
        setDefaultExercises();
        return;
      }
      
      const response = await axios.get(`${API_BASE_URL}/exercises`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success && response.data.data.length > 0) {
        const exercises = response.data.data.map(ex => ({
          id: ex._id,
          name: ex.name,
          targetMuscle: ex.targetMuscle,
          difficulty: ex.difficulty,
          defaultSets: ex.sets || 3,
          defaultReps: parseInt(ex.reps) || 10,
          defaultDuration: ex.duration ? parseInt(ex.duration) : null,
          defaultRest: parseInt(ex.rest) || 60,
          caloriesPerSet: parseInt(ex.calories) / (ex.sets || 3) || 5,
          caloriesPerMin: ex.duration ? parseInt(ex.calories) / (parseInt(ex.duration) / 60) : 8,
          type: ex.duration && ex.duration !== 'N/A' ? 'duration' : 'reps',
          icon: getExerciseIcon(ex.name, ex.targetMuscle)
        }));
        setExerciseLibrary(exercises);
      } else {
        // If no exercises from API, use default exercises
        setDefaultExercises();
      }
    } catch (error) {
      console.error("Error fetching exercises", error);
      // On error, use default exercises
      setDefaultExercises();
    }
  };

  const setDefaultExercises = () => {
    // Load custom exercises from localStorage first
    const customExercises = JSON.parse(localStorage.getItem('customExercises') || '[]');
    
    const defaultExercises = [
      { id: 1, name: 'Bench Press', targetMuscle: 'Chest', difficulty: 'Intermediate', defaultSets: 4, defaultReps: 10, defaultRest: 60, caloriesPerSet: 55, type: 'reps', icon: getExerciseIcon('Bench Press', 'Chest') },
      { id: 2, name: 'Push-ups', targetMuscle: 'Chest', difficulty: 'Beginner', defaultSets: 3, defaultReps: 15, defaultRest: 45, caloriesPerSet: 40, type: 'reps', icon: getExerciseIcon('Push-ups', 'Chest') },
      { id: 3, name: 'Squats', targetMuscle: 'Legs', difficulty: 'Beginner', defaultSets: 3, defaultReps: 12, defaultRest: 90, caloriesPerSet: 60, type: 'reps', icon: getExerciseIcon('Squats', 'Legs') },
      { id: 4, name: 'Leg Press', targetMuscle: 'Legs', difficulty: 'Beginner', defaultSets: 4, defaultReps: 12, defaultRest: 60, caloriesPerSet: 40, type: 'reps', icon: getExerciseIcon('Leg Press', 'Legs') },
      { id: 5, name: 'Deadlifts', targetMuscle: 'Back', difficulty: 'Advanced', defaultSets: 3, defaultReps: 8, defaultRest: 120, caloriesPerSet: 66.7, type: 'reps', icon: getExerciseIcon('Deadlifts', 'Back') },
      { id: 6, name: 'Pull-ups', targetMuscle: 'Back', difficulty: 'Advanced', defaultSets: 4, defaultReps: 8, defaultRest: 90, caloriesPerSet: 37.5, type: 'reps', icon: getExerciseIcon('Pull-ups', 'Back') },
      { id: 7, name: 'Shoulder Press', targetMuscle: 'Shoulders', difficulty: 'Intermediate', defaultSets: 3, defaultReps: 10, defaultRest: 60, caloriesPerSet: 46.7, type: 'reps', icon: getExerciseIcon('Shoulder Press', 'Shoulders') },
      { id: 8, name: 'Bicep Curls', targetMuscle: 'Arms', difficulty: 'Beginner', defaultSets: 3, defaultReps: 15, defaultRest: 45, caloriesPerSet: 33.3, type: 'reps', icon: getExerciseIcon('Bicep Curls', 'Arms') },
      { id: 9, name: 'Plank', targetMuscle: 'Abs', difficulty: 'Beginner', defaultDuration: 60, defaultRest: 45, caloriesPerMin: 90, type: 'duration', icon: getExerciseIcon('Plank', 'Abs') },
      { id: 10, name: 'Russian Twists', targetMuscle: 'Abs', difficulty: 'Intermediate', defaultSets: 3, defaultReps: 20, defaultRest: 30, caloriesPerSet: 40, type: 'reps', icon: getExerciseIcon('Russian Twists', 'Abs') },
      { id: 11, name: 'Running', targetMuscle: 'Cardio', difficulty: 'Intermediate', defaultDuration: 1800, defaultRest: 0, caloriesPerMin: 11.7, type: 'duration', icon: getExerciseIcon('Running', 'Cardio') },
      { id: 12, name: 'Jumping Jacks', targetMuscle: 'Cardio', difficulty: 'Beginner', defaultDuration: 120, defaultRest: 30, caloriesPerMin: 10, type: 'duration', icon: getExerciseIcon('Jumping Jacks', 'Cardio') },
      { id: 13, name: 'Burpees', targetMuscle: 'Cardio', difficulty: 'Advanced', defaultSets: 3, defaultReps: 15, defaultRest: 60, caloriesPerSet: 50, type: 'reps', icon: getExerciseIcon('Burpees', 'Cardio') },
      { id: 14, name: 'Mountain Climbers', targetMuscle: 'Cardio', difficulty: 'Intermediate', defaultDuration: 90, defaultRest: 45, caloriesPerMin: 12, type: 'duration', icon: getExerciseIcon('Mountain Climbers', 'Cardio') },
    ];
    
    // Add icons to custom exercises
    const customWithIcons = customExercises.map(ex => ({
      ...ex,
      icon: getExerciseIcon(ex.name, ex.targetMuscle)
    }));
    
    // Merge custom and default exercises
    setExerciseLibrary([...customWithIcons, ...defaultExercises]);
  };



  const calculateTotalCalories = (workout) => {
    if (!workout || !workout.exercises) return 0;
    
    return workout.exercises.reduce((total, ex) => {
      if (ex.duration) {
        return total + (ex.duration / 60) * (ex.caloriesPerMin || 8);
      } else if (ex.reps) {
        return total + (ex.caloriesPerSet || 5) * (ex.sets || 1);
      }
      return total;
    }, 0);
  };

  const handleAddExercise = (exercise) => {
    const newEx = {
      ...exercise,
      id: Date.now() + Math.random(),
      sets: exercise.type === 'reps' ? (exercise.defaultSets || 3) : null,
      reps: exercise.type === 'reps' ? (exercise.defaultReps || null) : null,
      duration: exercise.type === 'duration' ? (exercise.defaultDuration || null) : null,
      rest: exercise.defaultRest || 60,
      caloriesPerSet: exercise.caloriesPerSet,
      caloriesPerMin: exercise.caloriesPerMin,
      type: exercise.type,
      completed: false,
      icon: exercise.icon
    };
    setEditingExercise(newEx);
    setShowExerciseSelector(false);
  };

  const saveExerciseConfig = () => {
    if (!editingExercise) return;
    setNewWorkout(prev => ({
      ...prev,
      exercises: [...prev.exercises, editingExercise]
    }));
    setEditingExercise(null);
  };

  const removeExercise = (index) => {
    setNewWorkout(prev => ({
      ...prev,
      exercises: prev.exercises.filter((_, i) => i !== index)
    }));
  };

  const saveWorkout = async () => {
    if (!newWorkout.name || newWorkout.exercises.length === 0 || !newWorkout.goal) {
      alert('Please enter a workout name, select a goal, and add at least one exercise.');
      return;
    }

    const totalDuration = newWorkout.exercises.reduce((sum, ex) => {
      if (ex.duration) return sum + ex.duration + (ex.rest || 0);
      return sum + (ex.sets * 30) + (ex.rest * (ex.sets - 1 || 0));
    }, 0);

    const totalCalories = calculateTotalCalories({ exercises: newWorkout.exercises });

    const workoutData = {
      name: newWorkout.name,
      goal: newWorkout.goal,
      exercises: newWorkout.exercises.map(ex => ({
        name: ex.name,
        sets: ex.sets,
        reps: ex.reps,
        duration: ex.duration,
        rest: ex.rest,
        caloriesPerSet: ex.caloriesPerSet,
        caloriesPerMin: ex.caloriesPerMin,
        targetMuscle: ex.targetMuscle,
        type: ex.type
      })),
      totalDuration: Math.round(totalDuration / 60),
      totalCalories: Math.round(totalCalories),
      date: new Date().toISOString(),
      status: 'Pending',
      progress: 0
    };

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const userEmail = currentUser.email || 'guest';

    // Always generate ID for localStorage
    workoutData._id = Date.now().toString();

    // Try to save to API silently (optional)
    try {
      const token = localStorage.getItem('accessToken');
      if (token) {
        const response = await axios.post(`${API_BASE_URL}/workouts`, workoutData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.data.success && response.data.data._id) {
          workoutData._id = response.data.data._id;
        }
      }
    } catch (error) {
      // Silently fail - workout is already saved to localStorage
    }

    // Update state with icons
    const workoutWithIcons = {
      ...workoutData,
      exercises: workoutData.exercises.map((ex) => ({
        ...ex,
        icon: getExerciseIcon(ex.name, ex.targetMuscle)
      }))
    };
    
    const updatedWorkouts = [...workouts, workoutWithIcons];
    setWorkouts(updatedWorkouts);
    
    // Save to localStorage as backup
    localStorage.setItem(`userWorkouts_${userEmail}`, JSON.stringify([...workouts.map(w => ({
      ...w,
      exercises: w.exercises.map(e => {
        const { icon, ...rest } = e;
        return rest;
      })
    })), workoutData]));
    
    // Notify admin
    const adminNotifications = JSON.parse(localStorage.getItem('adminNotifications') || '[]');
    adminNotifications.unshift({
      id: Date.now(),
      message: `💪 ${currentUser.name || 'User'} created a new workout: "${workoutData.name}"`,
      time: 'Just now',
      read: false,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('adminNotifications', JSON.stringify(adminNotifications));
    
    // Automatically select the newly created workout
    handleSelectWorkout(workoutWithIcons);
    
    setShowWorkoutModal(false);
    setNewWorkout({ name: '', goal: '', exercises: [] });
  };

  const handleDeleteWorkout = async (workoutId, e) => {
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this workout?')) {
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const userEmail = currentUser.email || 'guest';
    
    // Remove from local state first
    const updatedWorkouts = workouts.filter(w => w._id !== workoutId);
    setWorkouts(updatedWorkouts);
    
    // Update localStorage
    const workoutsToSave = updatedWorkouts.map(w => ({
      ...w,
      exercises: w.exercises.map(e => {
        const { icon, ...rest } = e;
        return rest;
      })
    }));
    localStorage.setItem(`userWorkouts_${userEmail}`, JSON.stringify(workoutsToSave));
    
    // If the deleted workout is currently selected, clear the selection
    if (selectedWorkout && selectedWorkout._id === workoutId) {
      setSelectedWorkout(null);
      setActiveSession(null);
    }
  };

  const handleSelectWorkout = (workout) => {
    const session = {
      ...workout,
      currentExerciseIndex: 0,
      completedExercises: [],
      startTime: new Date().toISOString(),
      caloriesBurned: 0,
      totalCalories: workout.totalCalories || calculateTotalCalories(workout)
    };
    setSelectedWorkout(workout);
    setActiveSession(session);
    setSessionComplete(false);
    setTotalCaloriesBurned(0);
    setIsTimerRunning(false);
    setExerciseTimer(0);
    const firstExercise = workout.exercises[0];
    if (firstExercise.duration) {
      setTimer(firstExercise.duration);
    } else {
      setTimer(0);
    }
  };

  const handleStartExercise = () => {
    if (!activeSession) return;
    setIsTimerRunning(true);
  };

  const handleCompleteExercise = async () => {
    if (!activeSession) return;
    const currentExercise = activeSession.exercises[activeSession.currentExerciseIndex];
    let exerciseCalories = 0;
    if (currentExercise.duration) {
      exerciseCalories = (currentExercise.duration / 60) * (currentExercise.caloriesPerMin || 8);
    } else if (currentExercise.reps) {
      exerciseCalories = (currentExercise.caloriesPerSet || 5) * (currentExercise.sets || 1);
    }
    
    const updatedSession = { ...activeSession };
    updatedSession.completedExercises.push(activeSession.currentExerciseIndex);
    updatedSession.caloriesBurned += exerciseCalories;
    
    if (activeSession.currentExerciseIndex < activeSession.exercises.length - 1) {
      updatedSession.currentExerciseIndex++;
      setActiveSession(updatedSession);
      setTotalCaloriesBurned(updatedSession.caloriesBurned);
      setIsTimerRunning(false);
      setExerciseTimer(0);
      const nextExercise = updatedSession.exercises[updatedSession.currentExerciseIndex];
      if (nextExercise.duration) {
        setTimer(nextExercise.duration);
      } else {
        setTimer(0);
      }
    } else {
      setSessionComplete(true);
      setTotalCaloriesBurned(updatedSession.caloriesBurned);
      setActiveSession(null);
      
      // Update workout status in localStorage and state
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const userEmail = currentUser.email || 'guest';
      const updatedWorkouts = workouts.map(w => 
        w._id === selectedWorkout._id ? { ...w, status: 'Completed', progress: 100 } : w
      );
      setWorkouts(updatedWorkouts);
      
      // Save to localStorage without icons
      localStorage.setItem(`userWorkouts_${userEmail}`, JSON.stringify(updatedWorkouts.map(w => ({
        ...w,
        exercises: w.exercises.map(e => {
          const { icon, ...rest } = e;
          return rest;
        })
      }))));
      
      // Update registered user's workout count
      if (currentUser.email) {
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const userIndex = registeredUsers.findIndex(u => u.user?.email === currentUser.email);
        
        if (userIndex !== -1) {
          registeredUsers[userIndex] = {
            ...registeredUsers[userIndex],
            completedWorkouts: (registeredUsers[userIndex].completedWorkouts || 0) + 1,
            totalCaloriesBurned: (registeredUsers[userIndex].totalCaloriesBurned || 0) + Math.round(updatedSession.caloriesBurned),
            user: {
              ...registeredUsers[userIndex].user,
              lastActive: 'Today'
            }
          };
          localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
        }
      }
      
      // Update completed workouts count
      try {
        const token = localStorage.getItem('accessToken');
        if (token && selectedWorkout._id) {
          await axios.patch(
            `${API_BASE_URL}/workouts/${selectedWorkout._id}`,
            { status: 'Completed', progress: 100 },
            { headers: { Authorization: `Bearer ${token}` } }
          );
        }
      } catch (error) {
        console.error('Error updating workout status', error);
      }
    }
  };

  const handleSkipExercise = () => {
    if (!activeSession) return;
    setIsTimerRunning(false);
    setExerciseTimer(0);
    if (activeSession.currentExerciseIndex < activeSession.exercises.length - 1) {
      const updatedSession = { ...activeSession };
      updatedSession.currentExerciseIndex++;
      setActiveSession(updatedSession);
      const nextExercise = updatedSession.exercises[updatedSession.currentExerciseIndex];
      if (nextExercise.duration) {
        setTimer(nextExercise.duration);
      } else {
        setTimer(0);
      }
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Filter workouts based on search and goal
  const filteredWorkouts = workouts.filter(workout => {
    const matchesSearch = workout.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGoal = selectedGoal === 'All' || workout.goal === selectedGoal;
    return matchesSearch && matchesGoal;
  });

  const totalWorkouts = workouts.length;
  const completedWorkouts = workouts.filter(w => w.status === 'Completed' || w.progress === 100).length;
  const totalCaloriesBurnedAllTime = calculateTotalCaloriesBurned();
  
  const quickStats = [
    { label: "Total Workouts", value: totalWorkouts, icon: <Dumbbell size={24} className="text-blue-400" />, color: "blue" },
    { label: "Completed", value: completedWorkouts, icon: <CheckCircle size={24} className="text-green-400" />, color: "green" },
    { label: "Calories Burned", value: totalCaloriesBurnedAllTime.toLocaleString(), icon: <Flame size={24} className="text-orange-400" />, color: "orange" },
  ];

  const goals = ['All', 'Weight Loss', 'Muscle Gain', 'Endurance', 'General Fitness'];

  return (
    <div className="min-h-screen bg-black text-gray-200 font-inter">
      <div className="container mx-auto p-4 md:p-6 lg:p-8">
        {/* Header with Create Workout Button */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Workout Tracker
            </h2>
            <p className="text-gray-500 text-sm md:text-base">Create, track, and conquer your fitness goals</p>
          </div>
          <button
            onClick={() => setShowWorkoutModal(true)}
            className="group relative mt-4 md:mt-0 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-xl flex items-center shadow-lg shadow-red-600/20 transition-all duration-300 hover:shadow-red-600/40 hover:scale-105"
          >
            <Plus size={20} className="mr-2 group-hover:rotate-90 transition-transform duration-300" />
            <span className="font-medium">Create Workout</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {quickStats.map((stat, index) => (
            <div
              key={index}
              className="bg-black rounded-2xl border border-gray-800 p-6 hover:border-gray-700 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-gray-900 flex items-center justify-center border border-gray-800">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Search workouts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-black border border-gray-800 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </div>
          <select
            value={selectedGoal}
            onChange={(e) => setSelectedGoal(e.target.value)}
            className="px-4 py-3 bg-black border border-gray-800 rounded-xl text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          >
            {goals.map(goal => (
              <option key={goal} value={goal}>{goal}</option>
            ))}
          </select>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Workout Selection */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-black rounded-2xl border border-gray-800 p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center mr-3 border border-gray-800">
                  <Dumbbell size={18} className="text-blue-400" />
                </div>
                Your Workouts
                <span className="ml-auto text-sm text-gray-500">{filteredWorkouts.length}</span>
              </h3>
              
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 no-scrollbar">
                {filteredWorkouts.map((workout, index) => (
                  <div
                    key={workout._id || index}
                    className="group relative"
                  >
                    <button
                      onClick={() => handleSelectWorkout(workout)}
                      className="w-full text-left p-4 bg-gray-900/50 hover:bg-gray-900 rounded-xl transition-all duration-300 hover:scale-[1.02] border border-gray-800 hover:border-blue-500/20"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                          {workout.name}
                        </h4>
                        <span className="text-xs px-2 py-1 bg-orange-500/10 text-orange-400 rounded-full border border-orange-500/20 flex items-center gap-1">
                          <Flame size={12} />
                          {workout.totalCalories ? Math.round(workout.totalCalories) : '?'}
                        </span>
                      </div>
                      
                      <p className="text-xs text-gray-500 mb-3">{workout.goal}</p>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-1 bg-blue-500/10 text-blue-400 rounded-full flex items-center border border-blue-500/20">
                          <Activity size={12} className="mr-1" />
                          {workout.exercises.length} exercises
                        </span>
                        <span className="text-xs px-2 py-1 bg-purple-500/10 text-purple-400 rounded-full flex items-center border border-purple-500/20">
                          <Clock size={12} className="mr-1" />
                          {workout.totalDuration || '?'} min
                        </span>
                        {workout.status === 'Completed' && (
                          <span className="text-xs px-2 py-1 bg-green-500/10 text-green-400 rounded-full flex items-center border border-green-500/20">
                            <CheckCircle size={12} className="mr-1" />
                            Done
                          </span>
                        )}
                      </div>

                      {/* Preview of first few exercises */}
                      <div className="mt-3 flex flex-wrap gap-2 items-center">
                        {workout.exercises.slice(0, 3).map((ex, idx) => (
                          <span key={idx} className="flex items-center text-xs text-gray-600">
                            {ex.icon || <Dumbbell size={12} className="text-gray-600 mr-1" />}
                            <span>{ex.name}</span>
                            {idx < Math.min(workout.exercises.length, 3) - 1 && <span className="ml-1">,</span>}
                          </span>
                        ))}
                        {workout.exercises.length > 3 && (
                          <span className="text-xs text-gray-700">+{workout.exercises.length - 3} more</span>
                        )}
                      </div>
                    </button>
                    
                    {/* Delete button */}
                    <button
                      onClick={(e) => handleDeleteWorkout(workout._id, e)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg border border-red-500/20"
                      title="Delete workout"
                    >
                      <Trash2 size={16} className="text-red-400" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Section */}
            <div className="bg-black rounded-2xl border border-gray-800 p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center mr-3 border border-gray-800">
                  <MapPin size={18} className="text-green-400" />
                </div>
                Today's Route
              </h3>
              <div className="relative h-48 bg-black rounded-xl overflow-hidden mb-4 group border border-gray-800">
                <div ref={mapRef} className="w-full h-full" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-900/50 rounded-xl p-4 hover:bg-gray-900 transition-colors border border-gray-800">
                  <p className="text-xs text-gray-500 mb-1 flex items-center">
                    <Route size={12} className="mr-1 text-green-400" />
                    Distance
                  </p>
                  <p className="text-xl font-bold text-white">5.2 km</p>
                </div>
                <div className="bg-gray-900/50 rounded-xl p-4 hover:bg-gray-900 transition-colors border border-gray-800">
                  <p className="text-xs text-gray-500 mb-1 flex items-center">
                    <Clock size={12} className="mr-1 text-blue-400" />
                    Est. Time
                  </p>
                  <p className="text-xl font-bold text-white">32 min</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Active Workout Session */}
          <div className="lg:col-span-2">
            {sessionComplete ? (
              <div className="bg-black rounded-2xl border border-gray-800 p-8 text-center relative overflow-hidden h-full">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-gray-900 flex items-center justify-center mx-auto mb-6 border border-gray-800">
                    <Trophy size={48} className="text-yellow-400" />
                  </div>
                  
                  <h3 className="text-3xl font-bold text-white mb-3">Workout Complete! 🎉</h3>
                  <p className="text-gray-500 mb-8 text-lg">Great job! You've crushed your workout today!</p>
                  
                  <div className="grid grid-cols-2 gap-6 max-w-md mx-auto mb-8">
                    <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
                      <p className="text-sm text-gray-500 mb-1">Calories Burned</p>
                      <p className="text-3xl font-bold text-orange-400">{Math.round(totalCaloriesBurned)}</p>
                      <Flame size={16} className="text-orange-400 mt-1 mx-auto" />
                    </div>
                    <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
                      <p className="text-sm text-gray-500 mb-1">Duration</p>
                      <p className="text-3xl font-bold text-blue-400">25 min</p>
                      <Clock size={16} className="text-blue-400 mt-1 mx-auto" />
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSessionComplete(false);
                      window.location.href = '/dashboard';
                    }}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-medium shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all duration-300"
                  >
                    Back to Dashboard
                  </button>
                </div>
              </div>
            ) : activeSession ? (
              <div className="bg-black rounded-2xl border border-gray-800 p-6 h-full">
                {/* Session Header */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xl font-bold text-white">{activeSession.name}</h3>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Progress</p>
                      <p className="text-2xl font-bold text-blue-400">
                        {activeSession.completedExercises.length}/{activeSession.exercises.length}
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-900 rounded-full h-3 overflow-hidden border border-gray-800">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-500"
                      style={{ width: `${((activeSession.completedExercises.length) / activeSession.exercises.length) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Current Exercise */}
                {activeSession.exercises[activeSession.currentExerciseIndex] && (
                  <div className="bg-gray-900 rounded-xl p-6 mb-6 border border-gray-800">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-2xl font-bold text-white flex items-center gap-2">
                        {activeSession.exercises[activeSession.currentExerciseIndex].icon}
                        {activeSession.exercises[activeSession.currentExerciseIndex].name}
                      </h4>
                      <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm border border-blue-500/20">
                        Current
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {activeSession.exercises[activeSession.currentExerciseIndex].duration ? (
                        <>
                          <div className="text-center p-4 bg-black rounded-xl border border-gray-800">
                            <p className="text-sm text-gray-500 mb-2">Duration</p>
                            <p className="text-3xl font-bold text-blue-400">
                              {activeSession.exercises[activeSession.currentExerciseIndex].duration}s
                            </p>
                          </div>
                          <div className="text-center p-4 bg-black rounded-xl border border-gray-800">
                            <p className="text-sm text-gray-500 mb-2">Timer</p>
                            <p className="text-3xl font-bold text-green-400 font-mono">{formatTime(timer)}</p>
                          </div>
                          <div className="text-center p-4 bg-black rounded-xl border border-gray-800">
                            <p className="text-sm text-gray-500 mb-2">Elapsed</p>
                            <p className="text-3xl font-bold text-purple-400 font-mono">{formatTime(exerciseTimer)}</p>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-center p-4 bg-black rounded-xl border border-gray-800">
                            <p className="text-sm text-gray-500 mb-2">Sets</p>
                            <p className="text-3xl font-bold text-blue-400">
                              {activeSession.exercises[activeSession.currentExerciseIndex].sets || 3}
                            </p>
                          </div>
                          <div className="text-center p-4 bg-black rounded-xl border border-gray-800">
                            <p className="text-sm text-gray-500 mb-2">Reps</p>
                            <p className="text-3xl font-bold text-green-400">
                              {activeSession.exercises[activeSession.currentExerciseIndex].reps}
                            </p>
                          </div>
                          <div className="text-center p-4 bg-black rounded-xl border border-gray-800">
                            <p className="text-sm text-gray-500 mb-2">Timer</p>
                            <p className="text-3xl font-bold text-purple-400 font-mono">{formatTime(exerciseTimer)}</p>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-4 gap-3">
                      <button
                        onClick={() => {
                          if (!isTimerRunning) {
                            handleStartExercise();
                          } else {
                            setIsTimerRunning(false);
                          }
                        }}
                        className={`py-3 rounded-xl flex items-center justify-center font-medium transition-all duration-300 border ${
                          isTimerRunning 
                            ? 'bg-yellow-600/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-600/30' 
                            : 'bg-blue-600/20 text-blue-400 border-blue-500/30 hover:bg-blue-600/30'
                        }`}
                      >
                        {isTimerRunning ? <Pause size={18} className="mr-1" /> : <Play size={18} className="mr-1" />}
                        {isTimerRunning ? 'Pause' : 'Start'}
                      </button>
                      
                      <button
                        onClick={() => {
                          setIsTimerRunning(false);
                          setExerciseTimer(0);
                          const currentExercise = activeSession.exercises[activeSession.currentExerciseIndex];
                          if (currentExercise.duration) {
                            setTimer(currentExercise.duration);
                          }
                        }}
                        className="py-3 bg-purple-600/20 text-purple-400 rounded-xl flex items-center justify-center font-medium border border-purple-500/30 hover:bg-purple-600/30 transition-all duration-300"
                      >
                        <RotateCcw size={18} className="mr-1" /> Reset
                      </button>
                      
                      <button
                        onClick={handleCompleteExercise}
                        className="py-3 bg-green-600/20 text-green-400 rounded-xl flex items-center justify-center font-medium border border-green-500/30 hover:bg-green-600/30 transition-all duration-300"
                      >
                        <CheckCircle size={18} className="mr-1" /> Done
                      </button>
                      
                      <button
                        onClick={handleSkipExercise}
                        className="py-3 bg-gray-800 text-gray-400 rounded-xl flex items-center justify-center font-medium border border-gray-700 hover:bg-gray-700 transition-all duration-300"
                      >
                        <SkipForward size={18} className="mr-1" /> Skip
                      </button>
                    </div>
                  </div>
                )}

                {/* Upcoming Exercises */}
                <div>
                  <h5 className="text-sm font-semibold text-gray-500 mb-3 flex items-center">
                    <Watch size={16} className="mr-2" />
                    Upcoming Exercises
                  </h5>
                  <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar pr-2">
                    {activeSession.exercises.slice(activeSession.currentExerciseIndex + 1).map((exercise, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-gray-900/50 rounded-xl hover:bg-gray-900 transition-colors border border-gray-800">
                        <div className="flex items-center gap-2">
                          {exercise.icon}
                          <span className="text-white">{exercise.name}</span>
                        </div>
                        <span className="text-sm text-gray-500">
                          {exercise.duration ? `${exercise.duration}s` : `${exercise.reps} reps`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Calories Summary */}
                <div className="mt-4 pt-4 border-t border-gray-800">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 flex items-center">
                      <Flame size={18} className="mr-2 text-orange-400" />
                      Calories Burned
                    </span>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-orange-400">
                        {Math.round(totalCaloriesBurned)}
                      </span>
                      <span className="text-gray-600 text-sm ml-1">
                        / {Math.round(activeSession.totalCalories)} cal
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* No Active Session - Height matched to left column cards */
              <div className="bg-black rounded-2xl border border-gray-800 p-12 text-center h-full flex flex-col items-center justify-center min-h-[650px]">
                <div className="w-24 h-24 rounded-full bg-gray-900 flex items-center justify-center mx-auto mb-6 border border-gray-800">
                  <Dumbbell size={48} className="text-gray-600" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">No Active Workout</h3>
                <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                  Select a workout from the left or create a new one to begin your fitness journey!
                </p>
                
                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto w-full">
                  <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
                    <p className="text-sm text-gray-500 mb-1">Today's Goal</p>
                    <p className="text-xl font-bold text-white flex items-center justify-center">
                      <Target size={18} className="mr-2 text-blue-400" />
                      30 min
                    </p>
                  </div>
                  <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
                    <p className="text-sm text-gray-500 mb-1">Est. Calories</p>
                    <p className="text-xl font-bold text-white flex items-center justify-center">
                      <Flame size={18} className="mr-2 text-orange-400" />
                      250 cal
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowWorkoutModal(true)}
                  className="mt-8 px-6 py-2 bg-gray-900 hover:bg-gray-800 text-blue-400 rounded-lg transition-colors inline-flex items-center border border-gray-800"
                >
                  <Plus size={16} className="mr-2" />
                  Create Your First Workout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Workout Modal */}
      {showWorkoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl border border-gray-800 bg-black p-6 shadow-2xl my-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center">
                <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center mr-3 border border-gray-800">
                  <Plus size={18} className="text-blue-400" />
                </div>
                Create New Workout
              </h3>
              <button
                onClick={() => setShowWorkoutModal(false)}
                className="w-8 h-8 rounded-lg bg-gray-900 hover:bg-gray-800 flex items-center justify-center transition-colors border border-gray-800"
              >
                <X size={18} className="text-gray-400" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-500 mb-2">Workout Name</label>
                <input
                  type="text"
                  value={newWorkout.name}
                  onChange={(e) => setNewWorkout({ ...newWorkout, name: e.target.value })}
                  placeholder="e.g., Fat Loss Plan"
                  className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-500 mb-2">Goal</label>
                <select
                  value={newWorkout.goal}
                  onChange={(e) => setNewWorkout({ ...newWorkout, goal: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                >
                  <option value="" disabled>Select Goal</option>
                  <option>Weight Loss</option>
                  <option>Muscle Gain</option>
                  <option>Endurance</option>
                  <option>General Fitness</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-gray-500">Exercises</label>
                  <button
                    onClick={() => setShowExerciseSelector(true)}
                    className="text-sm text-blue-400 hover:text-blue-300 flex items-center px-3 py-1 rounded-lg hover:bg-blue-500/10 transition-colors border border-blue-500/20"
                  >
                    <Plus size={16} className="mr-1" /> Add Exercise
                  </button>
                </div>

                {newWorkout.exercises.length === 0 ? (
                  <div className="text-center py-12 bg-gray-900 rounded-xl border border-dashed border-gray-800">
                    <Dumbbell size={40} className="mx-auto mb-3 text-gray-700" />
                    <p className="text-gray-500 text-sm">No exercises added yet</p>
                    <p className="text-gray-600 text-xs mt-1">Click "Add Exercise" to get started</p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto no-scrollbar pr-2">
                    {newWorkout.exercises.map((ex, index) => (
                      <div key={ex.id} className="group bg-gray-900 hover:bg-gray-800 rounded-xl p-3 flex justify-between items-center transition-colors border border-gray-800">
                        <div className="flex items-center gap-2">
                          {ex.icon}
                          <div>
                            <p className="font-medium text-white">{ex.name}</p>
                            <p className="text-xs text-gray-500">
                              {ex.duration 
                                ? `${ex.duration}s duration · Rest ${ex.rest}s` 
                                : `${ex.sets} sets × ${ex.reps} reps · Rest ${ex.rest}s`
                              }
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeExercise(index)}
                          className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-8">
              <button
                onClick={() => setShowWorkoutModal(false)}
                className="px-6 py-2 rounded-xl border border-gray-800 text-gray-300 hover:bg-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={saveWorkout}
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center shadow-lg shadow-blue-600/30"
              >
                <Save size={18} className="mr-2" /> Save Workout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exercise Selector Modal */}
      {showExerciseSelector && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-gray-800 bg-black p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center">
                <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center mr-3 border border-gray-800">
                  <Target size={18} className="text-purple-400" />
                </div>
                Select Exercise
              </h3>
              <button
                onClick={() => setShowExerciseSelector(false)}
                className="w-8 h-8 rounded-lg bg-gray-900 hover:bg-gray-800 flex items-center justify-center transition-colors border border-gray-800"
              >
                <X size={18} className="text-gray-400" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto no-scrollbar pr-2">
              {exerciseLibrary.map((exercise) => (
                <button
                  key={exercise.id}
                  onClick={() => handleAddExercise(exercise)}
                  className="group text-left p-4 bg-gray-900 hover:bg-gray-800 rounded-xl transition-all border border-gray-800 hover:border-blue-500/30"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {exercise.icon}
                      <div>
                        <p className="font-medium text-white group-hover:text-blue-400 transition-colors">{exercise.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs px-2 py-0.5 bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/20 flex items-center">
                            <Target size={10} className="mr-1" />
                            {exercise.targetMuscle}
                          </span>
                          <span className="text-xs px-2 py-0.5 bg-orange-500/10 text-orange-400 rounded-full border border-orange-500/20">
                            {exercise.difficulty}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Exercise Configuration Modal */}
      {editingExercise && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-black p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center">
              <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center mr-3 border border-gray-800">
                <Edit size={18} className="text-green-400" />
              </div>
              Configure {editingExercise.name}
            </h3>
            
            {editingExercise.type === 'duration' ? (
              <>
                <div className="mb-4">
                  <label className="block text-sm text-gray-500 mb-2">Duration (seconds)</label>
                  <input
                    type="number"
                    value={editingExercise.duration}
                    onChange={(e) => setEditingExercise({ ...editingExercise, duration: parseInt(e.target.value) })}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm text-gray-500 mb-2">Rest (seconds)</label>
                  <input
                    type="number"
                    value={editingExercise.rest}
                    onChange={(e) => setEditingExercise({ ...editingExercise, rest: parseInt(e.target.value) })}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="mb-4">
                  <label className="block text-sm text-gray-500 mb-2">Sets</label>
                  <input
                    type="number"
                    value={editingExercise.sets}
                    onChange={(e) => setEditingExercise({ ...editingExercise, sets: parseInt(e.target.value) })}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm text-gray-500 mb-2">Reps</label>
                  <input
                    type="number"
                    value={editingExercise.reps}
                    onChange={(e) => setEditingExercise({ ...editingExercise, reps: parseInt(e.target.value) })}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm text-gray-500 mb-2">Rest between sets (seconds)</label>
                  <input
                    type="number"
                    value={editingExercise.rest}
                    onChange={(e) => setEditingExercise({ ...editingExercise, rest: parseInt(e.target.value) })}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setEditingExercise(null)}
                className="px-6 py-2 rounded-xl border border-gray-800 text-gray-300 hover:bg-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={saveExerciseConfig}
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
              >
                Add to Workout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom CSS */}
      <style>{`
        /* Hide scrollbar for Chrome, Safari and Opera */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        
        /* Hide scrollbar for IE, Edge and Firefox */
        .no-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>
    </div>
  );
};

export default WorkoutTracker;