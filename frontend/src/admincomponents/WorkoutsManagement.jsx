import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { Dumbbell, Target, Video, FileText, Hash, Repeat, Clock, Timer, Weight, Flame, TrendingUp, Edit, Trash2 } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const WorkoutsManagement = ({ standalone = true, sidebarOpen = true }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // Data states
  const [workouts, setWorkouts] = useState([]);
  const [filteredWorkouts, setFilteredWorkouts] = useState([]);
  const [exercises, setExercises] = useState([]);
  
  // UI states
  const [searchTerm, setSearchTerm] = useState('');
  const [workoutTypeFilter, setWorkoutTypeFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  
  // Modal states
  const [showAddWorkoutModal, setShowAddWorkoutModal] = useState(false);
  const [showEditWorkoutModal, setShowEditWorkoutModal] = useState(false);
  const [showAddExerciseModal, setShowAddExerciseModal] = useState(false);
  const [showEditExerciseModal, setShowEditExerciseModal] = useState(false);
  
  // Form states
  const [workoutForm, setWorkoutForm] = useState({
    name: '',
    type: 'cardio',
    difficulty: 'beginner',
    duration: 45,
    calories: 350,
    description: '',
    exercises: []
  });
  
  const [exerciseForm, setExerciseForm] = useState({
    name: '',
    target: '',
    type: 'strength',
    sets: 3,
    reps: 12,
    duration: null,
    rest: 60,
    weight: null,
    calories: null,
    difficulty: 'intermediate',
    demoVideo: '',
    instructions: ''
  });
  
  const [editingWorkoutId, setEditingWorkoutId] = useState(null);
  const [editingExerciseId, setEditingExerciseId] = useState(null);

  // Mock data fallback (remove when API ready)
  const mockExercises = [
    { id: 1, name: "Barbell Bench Press", target: "Chest, Triceps, Shoulders", type: "strength", sets: 3, reps: 12, rest: 60, difficulty: "intermediate" },
    { id: 2, name: "Treadmill Running", target: "Cardiovascular, Legs", type: "cardio", duration: 30, calories: 300, difficulty: "beginner" },
    { id: 3, name: "Burpees", target: "Full Body, HIIT", type: "hiit", sets: 3, reps: 15, rest: 30, difficulty: "advanced" },
    { id: 4, name: "Sun Salutation", target: "Full Body, Flexibility", type: "yoga", duration: 15, difficulty: "beginner" },
    { id: 5, name: "Spin Cycling", target: "Legs, Cardiovascular", type: "cycling", duration: 45, calories: 400, difficulty: "intermediate" }
  ];

  // Fetch data on mount
  useEffect(() => {
    fetchWorkouts();
    fetchExercises();
  }, []);

  // Filter workouts when search/filter changes
  useEffect(() => {
    let filtered = workouts;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(w =>
        w.name?.toLowerCase().includes(term) ||
        w.memberName?.toLowerCase().includes(term) ||
        w.type?.toLowerCase().includes(term)
      );
    }

    if (workoutTypeFilter !== 'all') {
      filtered = filtered.filter(w => w.type === workoutTypeFilter);
    }

    setFilteredWorkouts(filtered);
  }, [searchTerm, workoutTypeFilter, workouts]);

  // API calls
  const fetchWorkouts = async () => {
    setLoading(true);
    try {
      // First, load from localStorage
      const localWorkouts = localStorage.getItem('userWorkouts');
      if (localWorkouts) {
        try {
          const parsedWorkouts = JSON.parse(localWorkouts);
          setWorkouts(parsedWorkouts);
          setLoading(false);
          return;
        } catch (error) {
          console.error('Error parsing local workouts', error);
        }
      }

      // Fallback to API
      const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
      if (!token) {
        setWorkouts([]);
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/admin/workouts', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setWorkouts(data.data);
      } else {
        setWorkouts([]);
      }
    } catch (error) {
      console.error('Error fetching workouts:', error);
      setWorkouts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchExercises = async () => {
    try {
      // Always show mock exercises + custom exercises
      const customExercises = JSON.parse(localStorage.getItem('customExercises') || '[]');
      const allExercises = [
        ...mockExercises,
        ...customExercises.map(ex => ({
          ...ex,
          _id: ex.id,
          target: ex.targetMuscle
        }))
      ];
      setExercises(allExercises);
    } catch (error) {
      console.error('Error fetching exercises:', error);
      setExercises(mockExercises);
    }
  };

  // Workout CRUD
  const handleCreateWorkout = async (e) => {
    e.preventDefault();
    try {
      const newWorkout = {
        _id: Date.now().toString(),
        ...workoutForm,
        createdAt: new Date().toISOString()
      };
      
      const updatedWorkouts = [...workouts, newWorkout];
      setWorkouts(updatedWorkouts);
      localStorage.setItem('userWorkouts', JSON.stringify(updatedWorkouts));
      
      // Add notification for users
      const notification = {
        id: Date.now(),
        message: `🎉 New workout "${newWorkout.name}" has been added by admin!`,
        time: 'Just now',
        read: false,
        timestamp: Date.now()
      };
      const existingNotifs = JSON.parse(localStorage.getItem('userNotifications') || '[]');
      localStorage.setItem('userNotifications', JSON.stringify([notification, ...existingNotifs]));
      
      setShowAddWorkoutModal(false);
      resetWorkoutForm();
      toast.success('Workout created successfully!');
    } catch (error) {
      console.error('Error creating workout:', error);
      toast.error('Error creating workout');
    }
  };

  const handleUpdateWorkout = async (e) => {
    e.preventDefault();
    try {
      const updatedWorkouts = workouts.map(w => 
        w._id === editingWorkoutId ? { ...w, ...workoutForm } : w
      );
      setWorkouts(updatedWorkouts);
      localStorage.setItem('userWorkouts', JSON.stringify(updatedWorkouts));
      
      // Add notification for users
      const notification = {
        id: Date.now(),
        message: `🔄 Workout "${workoutForm.name}" has been updated by admin!`,
        time: 'Just now',
        read: false,
        timestamp: Date.now()
      };
      const existingNotifs = JSON.parse(localStorage.getItem('userNotifications') || '[]');
      localStorage.setItem('userNotifications', JSON.stringify([notification, ...existingNotifs]));
      
      setShowEditWorkoutModal(false);
      resetWorkoutForm();
      toast.success('Workout updated successfully!');
    } catch (error) {
      console.error('Error updating workout:', error);
      toast.error('Error updating workout');
    }
  };

  const handleDeleteWorkout = async (id) => {
    const confirmDelete = () => {
      toast.info(
        <div>
          <p>Are you sure you want to delete this workout?</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button
              onClick={() => { toast.dismiss(); performDeleteWorkout(id); }}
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

    const performDeleteWorkout = async (id) => {
    try {
      const workoutToDelete = workouts.find(w => w._id === id);
      const updatedWorkouts = workouts.filter(w => w._id !== id);
      setWorkouts(updatedWorkouts);
      localStorage.setItem('userWorkouts', JSON.stringify(updatedWorkouts));
      
      // Add notification for users
      if (workoutToDelete) {
        const notification = {
          id: Date.now(),
          message: `🗑️ Workout "${workoutToDelete.name}" has been removed by admin.`,
          time: 'Just now',
          read: false,
          timestamp: Date.now()
        };
        const existingNotifs = JSON.parse(localStorage.getItem('userNotifications') || '[]');
        localStorage.setItem('userNotifications', JSON.stringify([notification, ...existingNotifs]));
      }
      
      toast.success('Workout deleted successfully!');
    } catch (error) {
      console.error('Error deleting workout:', error);
      toast.error('Error deleting workout');
    }
    };

    confirmDelete();
  };

  // Exercise CRUD
  const handleCreateExercise = async (e) => {
    e.preventDefault();
    try {
      // Save to localStorage first
      const newExercise = {
        id: Date.now(),
        _id: Date.now().toString(),
        ...exerciseForm
      };
      
      const updatedExercises = [...exercises, newExercise];
      setExercises(updatedExercises);
      
      // Also save to customExercises for WorkoutTracker
      const customExercises = JSON.parse(localStorage.getItem('customExercises') || '[]');
      customExercises.push({
        id: newExercise.id,
        name: exerciseForm.name,
        targetMuscle: exerciseForm.target,
        difficulty: exerciseForm.difficulty,
        defaultSets: exerciseForm.sets,
        defaultReps: exerciseForm.reps,
        defaultDuration: exerciseForm.duration,
        defaultRest: exerciseForm.rest,
        caloriesPerSet: exerciseForm.calories || 10,
        caloriesPerMin: exerciseForm.calories || 5,
        type: exerciseForm.type
      });
      localStorage.setItem('customExercises', JSON.stringify(customExercises));
      
      setShowAddExerciseModal(false);
      resetExerciseForm();
      toast.success('Exercise added successfully!');
      
      // Try API in background
      const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
      if (token) {
        fetch('http://localhost:5000/api/admin/exercises', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(exerciseForm)
        }).catch(() => {});
      }
    } catch (error) {
      console.error('Error adding exercise:', error);
      toast.error('Error adding exercise');
    }
  };

  const handleUpdateExercise = async (e) => {
    e.preventDefault();
    try {
      // Update in localStorage first
      const updatedExercises = exercises.map(ex => 
        (ex._id === editingExerciseId || ex.id === editingExerciseId) 
          ? { ...ex, ...exerciseForm } 
          : ex
      );
      setExercises(updatedExercises);
      
      // Update in customExercises
      const customExercises = JSON.parse(localStorage.getItem('customExercises') || '[]');
      const updatedCustom = customExercises.map(ex => 
        ex.id === editingExerciseId
          ? {
              id: ex.id,
              name: exerciseForm.name,
              targetMuscle: exerciseForm.target,
              difficulty: exerciseForm.difficulty,
              defaultSets: exerciseForm.sets,
              defaultReps: exerciseForm.reps,
              defaultDuration: exerciseForm.duration,
              defaultRest: exerciseForm.rest,
              caloriesPerSet: exerciseForm.calories || 10,
              caloriesPerMin: exerciseForm.calories || 5,
              type: exerciseForm.type
            }
          : ex
      );
      localStorage.setItem('customExercises', JSON.stringify(updatedCustom));
      
      setShowEditExerciseModal(false);
      resetExerciseForm();
      toast.success('Exercise updated successfully!');
      
      // Try API in background
      const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
      if (token) {
        fetch(`http://localhost:5000/api/admin/exercises/${editingExerciseId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(exerciseForm)
        }).catch(() => {});
      }
    } catch (error) {
      console.error('Error updating exercise:', error);
      toast.error('Error updating exercise');
    }
  };

  const handleDeleteExercise = async (id) => {
    const confirmDelete = () => {
      toast.info(
        <div>
          <p>Are you sure you want to delete this exercise?</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button
              onClick={() => { toast.dismiss(); performDeleteExercise(id); }}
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

    const performDeleteExercise = async (id) => {
    try {
      // Delete from localStorage first
      const updatedExercises = exercises.filter(ex => ex._id !== id && ex.id !== id);
      setExercises(updatedExercises);
      
      // Delete from customExercises
      const customExercises = JSON.parse(localStorage.getItem('customExercises') || '[]');
      const updatedCustom = customExercises.filter(ex => ex.id !== id);
      localStorage.setItem('customExercises', JSON.stringify(updatedCustom));
      
      toast.success('Exercise deleted successfully!');
      
      // Try API in background
      const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
      if (token) {
        fetch(`http://localhost:5000/api/admin/exercises/${id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        }).catch(() => {});
      }
    } catch (error) {
      console.error('Error deleting exercise:', error);
      toast.error('Error deleting exercise');
    }
    };

    confirmDelete();
  };

  // Form helpers
  const resetWorkoutForm = () => {
    setWorkoutForm({
      name: '',
      type: 'cardio',
      difficulty: 'beginner',
      duration: 45,
      calories: 350,
      description: '',
      exercises: []
    });
    setEditingWorkoutId(null);
  };

  const resetExerciseForm = () => {
    setExerciseForm({
      name: '',
      target: '',
      type: 'strength',
      sets: 3,
      reps: 12,
      duration: null,
      rest: 60,
      weight: null,
      calories: null,
      difficulty: 'intermediate',
      demoVideo: '',
      instructions: ''
    });
    setEditingExerciseId(null);
  };

  const openEditWorkout = (workout) => {
    setEditingWorkoutId(workout._id);
    setWorkoutForm({
      name: workout.name,
      type: workout.type,
      difficulty: workout.difficulty,
      duration: workout.duration,
      calories: workout.calories,
      description: workout.description,
      exercises: workout.exercises || []
    });
    setShowEditWorkoutModal(true);
  };

  const openEditExercise = (exercise) => {
    setEditingExerciseId(exercise._id || exercise.id);
    setExerciseForm({
      name: exercise.name,
      target: exercise.target || exercise.targetMuscle || '',
      type: exercise.type || 'strength',
      sets: exercise.sets || 3,
      reps: exercise.reps || 12,
      duration: exercise.duration || null,
      rest: exercise.rest || 60,
      weight: exercise.weight || null,
      calories: exercise.calories || null,
      difficulty: exercise.difficulty || 'intermediate',
      demoVideo: exercise.demoVideo || '',
      instructions: exercise.instructions || ''
    });
    setShowEditExerciseModal(true);
  };

  // Helper to get workout type label
  const getWorkoutTypeLabel = (type) => {
    const labels = {
      'cardio': 'Cardio',
      'strength': 'Strength',
      'hiit': 'HIIT',
      'yoga': 'Yoga',
      'cycling': 'Cycling',
      'pilates': 'Pilates'
    };
    return labels[type] || type;
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('light-mode', !isDarkMode);
    document.body.classList.toggle('dark-mode', isDarkMode);
  };

  return (
    <>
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
      
      <header className="admin-topbar px-6 py-4 flex justify-between items-center black-card" style={{
        marginLeft: sidebarOpen ? '192px' : '0',
        transition: 'margin-left 0.3s ease'
      }}>
        <div className="flex items-center">
          <div className="relative">
                <i className="fas fa-search absolute left-3 top-3 text-gray-500"></i>
                <input
                  type="text"
                  placeholder="Search workouts, exercises, or members..."
                  className="pl-10 pr-4 py-2 rounded-lg w-96 black-bg"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-800 text-gray-400 hover:text-white black-card">
              <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
            <button onClick={() => setShowAddWorkoutModal(true)} className="px-4 py-2 rounded-lg flex items-center" style={{ background: '#ef4444', color: 'white', border: 'none', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <i className="fas fa-plus-circle mr-2"></i> New Workout
            </button>
          </div>
        </header>

        <div className="p-6" style={{
          marginLeft: sidebarOpen ? '192px' : '0',
          transition: 'margin-left 0.3s ease'
        }}>
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-white">Workouts Management</h2>
                  <p className="text-gray-400">Track, manage, and analyze workout sessions and exercises</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right stat-card-mini black-card">
                    <p className="text-sm text-gray-400">Total Workouts</p>
                    <p className="text-2xl font-bold accent-green">{workouts.length}</p>
                  </div>
                  <div className="text-right stat-card-mini black-card">
                    <p className="text-sm text-gray-400">Exercises</p>
                    <p className="text-2xl font-bold accent-blue">{exercises.length}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Workouts Table */}
            <div className="rounded-xl overflow-hidden mb-6 black-card">
              <div className="px-6 py-4 table-header flex justify-between items-center">
                <h3 className="text-lg font-semibold text-white">Workouts</h3>
                <select
                  className="rounded-lg px-3 py-1 text-sm black-bg"
                  value={workoutTypeFilter}
                  onChange={(e) => setWorkoutTypeFilter(e.target.value)}
                >
                  <option value="all">All Types</option>
                  <option value="cardio">Cardio</option>
                  <option value="strength">Strength</option>
                  <option value="hiit">HIIT</option>
                  <option value="yoga">Yoga</option>
                  <option value="cycling">Cycling</option>
                  <option value="pilates">Pilates</option>
                </select>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full table-fixed">
                  <thead className="table-header">
                    <tr>
                      <th className="w-1/4 px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Name</th>
                      <th className="w-1/6 px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Type</th>
                      <th className="w-1/6 px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Duration</th>
                      <th className="w-1/6 px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Calories</th>
                      <th className="w-1/6 px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Difficulty</th>
                      <th className="w-1/6 px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr><td colSpan="6" className="text-center py-4 text-gray-400">Loading...</td></tr>
                    ) : filteredWorkouts.length === 0 ? (
                      <tr><td colSpan="6" className="text-center py-4 text-gray-400">No workouts found</td></tr>
                    ) : (
                      filteredWorkouts.map(workout => (
                        <tr key={workout._id} className="table-row border-b border-gray-800 hover:bg-gray-800/30">
                          <td className="px-6 py-4 align-middle">
                            <div className="font-medium text-white">{workout.name}</div>
                          </td>
                          <td className="px-6 py-4 align-middle">
                            <span className={`workout-badge badge-${workout.type} px-3 py-1 rounded-full text-xs inline-block`}>
                              {getWorkoutTypeLabel(workout.type)}
                            </span>
                          </td>
                          <td className="px-6 py-4 align-middle text-gray-300">{workout.duration} min</td>
                          <td className="px-6 py-4 align-middle text-green-400">{workout.calories} cal</td>
                          <td className="px-6 py-4 align-middle">
                            <span className="capitalize text-gray-300">{workout.difficulty}</span>
                          </td>
                          <td className="px-6 py-4 align-middle">
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => openEditWorkout(workout)} 
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  background: '#1f2937',
                                  border: '1px solid #374151',
                                  borderRadius: '6px',
                                  cursor: 'pointer',
                                  color: '#9ca3af'
                                }}
                                title="Edit"
                              >
                                <Edit size={16} strokeWidth={2} style={{ color: '#9ca3af' }} />
                              </button>
                              <button 
                                onClick={() => handleDeleteWorkout(workout._id)} 
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  background: '#1f2937',
                                  border: '1px solid #374151',
                                  borderRadius: '6px',
                                  cursor: 'pointer',
                                  color: '#ef4444'
                                }}
                                title="Delete"
                              >
                                <Trash2 size={16} strokeWidth={2} style={{ color: '#ef4444' }} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Exercise Library */}
            <div className="rounded-xl overflow-hidden black-card">
              <div className="px-6 py-4 table-header flex justify-between items-center">
                <h3 className="text-lg font-semibold text-white">Exercise Library</h3>
                <button onClick={() => setShowAddExerciseModal(true)} className="btn-outline px-3 py-1 rounded-lg text-sm">
                  <i className="fas fa-plus mr-1"></i> Add Exercise
                </button>
              </div>
              <div className="p-4 md:p-6">
                <div className="grid grid-cols-1 gap-4">
                  {exercises.map(ex => (
                    <div key={ex._id || ex.id} className="black-bg rounded-lg p-4 hover:border-gray-700 transition-colors border border-gray-800">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1 grid grid-cols-2 md:grid-cols-6 lg:grid-cols-11 gap-3 md:gap-4">
                          {/* Exercise Name */}
                          <div className="col-span-2 md:col-span-1">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                              <Dumbbell size={14} />
                              <span>Exercise</span>
                            </div>
                            <div className="font-medium text-white">{ex.name}</div>
                          </div>
                          
                          {/* Target */}
                          <div className="col-span-2 md:col-span-1">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                              <Target size={14} />
                              <span>Target</span>
                            </div>
                            <div className="text-sm text-gray-300">{ex.target || ex.targetMuscle || '-'}</div>
                          </div>
                          
                          {/* Demo */}
                          <div className="hidden lg:block">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                              <Video size={14} />
                              <span>Demo</span>
                            </div>
                            {ex.demoVideo ? (
                              <a href={ex.demoVideo} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-sm flex items-center gap-1">
                                <Video size={14} /> View
                              </a>
                            ) : (
                              <span className="text-gray-500 text-sm">-</span>
                            )}
                          </div>
                          
                          {/* Instructions */}
                          <div className="hidden lg:block">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                              <FileText size={14} />
                              <span>How To</span>
                            </div>
                            {ex.instructions ? (
                              <button className="text-blue-400 hover:text-blue-300 text-sm flex items-center gap-1" title={ex.instructions}>
                                <FileText size={14} /> Steps
                              </button>
                            ) : (
                              <span className="text-gray-500 text-sm">-</span>
                            )}
                          </div>
                          
                          {/* Sets */}
                          <div className="hidden md:block">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                              <Hash size={14} />
                              <span>Sets</span>
                            </div>
                            <div className="text-sm text-gray-300">{ex.sets || '-'}</div>
                          </div>
                          
                          {/* Reps */}
                          <div className="hidden md:block">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                              <Repeat size={14} />
                              <span>Reps</span>
                            </div>
                            <div className="text-sm text-gray-300">{ex.reps ? `${ex.reps}` : '-'}</div>
                          </div>
                          
                          {/* Duration */}
                          <div className="hidden lg:block">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                              <Clock size={14} />
                              <span>Duration</span>
                            </div>
                            <div className="text-sm text-gray-300">{ex.duration ? `${ex.duration}s` : '-'}</div>
                          </div>
                          
                          {/* Rest */}
                          <div className="hidden lg:block">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                              <Timer size={14} />
                              <span>Rest</span>
                            </div>
                            <div className="text-sm text-gray-300">{ex.rest ? `${ex.rest}s` : '-'}</div>
                          </div>
                          
                          {/* Weight */}
                          <div className="hidden lg:block">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                              <Weight size={14} />
                              <span>Weight</span>
                            </div>
                            <div className="text-sm text-gray-300">{ex.weight ? `${ex.weight} kg` : '-'}</div>
                          </div>
                          
                          {/* Calories */}
                          <div className="hidden md:block">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                              <Flame size={14} />
                              <span>Calories</span>
                            </div>
                            <div className="text-sm text-green-400">{ex.calories ? `${ex.calories}` : '-'}</div>
                          </div>
                          
                          {/* Difficulty */}
                          <div className="hidden md:block">
                            <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                              <TrendingUp size={14} />
                              <span>Difficulty</span>
                            </div>
                            <div className="text-sm capitalize text-gray-300">{ex.difficulty || 'intermediate'}</div>
                          </div>
                        </div>
                        
                        {/* Actions */}
                        <div className="flex items-center gap-2 md:flex-col md:gap-1">
                          <button 
                            onClick={() => openEditExercise(ex)} 
                            style={{
                              width: '32px',
                              height: '32px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              background: '#1f2937',
                              border: '1px solid #374151',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              color: '#9ca3af'
                            }}
                            title="Edit"
                          >
                            <Edit size={16} strokeWidth={2} style={{ color: '#9ca3af' }} />
                          </button>
                          <button 
                            onClick={() => handleDeleteExercise(ex._id || ex.id)} 
                            style={{
                              width: '32px',
                              height: '32px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              background: '#1f2937',
                              border: '1px solid #374151',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              color: '#ef4444'
                            }}
                            title="Delete"
                          >
                            <Trash2 size={16} strokeWidth={2} style={{ color: '#ef4444' }} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>          </div>      {/* Add/Edit Workout Modal - Pure Black */}
      {(showAddWorkoutModal || showEditWorkoutModal) && (
        <>
          <div className="modal-overlay" onClick={() => {
            setShowAddWorkoutModal(false);
            setShowEditWorkoutModal(false);
            resetWorkoutForm();
          }}></div>
          <div className="modal-content black-card">
            <div className="modal-header">
              <h3 className="text-xl font-bold text-white">{showEditWorkoutModal ? 'Edit Workout' : 'Create New Workout'}</h3>
              <button className="modal-close" onClick={() => {
                setShowAddWorkoutModal(false);
                setShowEditWorkoutModal(false);
                resetWorkoutForm();
              }}>
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>

            <form onSubmit={showEditWorkoutModal ? handleUpdateWorkout : handleCreateWorkout}>
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Workout Name</label>
                <input
                  type="text"
                  className="w-full rounded-lg px-3 py-2 black-bg"
                  value={workoutForm.name}
                  onChange={(e) => setWorkoutForm({...workoutForm, name: e.target.value})}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Type</label>
                  <select
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    value={workoutForm.type}
                    onChange={(e) => setWorkoutForm({...workoutForm, type: e.target.value})}
                    required
                  >
                    <option value="cardio">Cardio</option>
                    <option value="strength">Strength</option>
                    <option value="hiit">HIIT</option>
                    <option value="yoga">Yoga</option>
                    <option value="cycling">Cycling</option>
                    <option value="pilates">Pilates</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Difficulty</label>
                  <select
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    value={workoutForm.difficulty}
                    onChange={(e) => setWorkoutForm({...workoutForm, difficulty: e.target.value})}
                    required
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Duration (min)</label>
                  <input
                    type="number"
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    value={workoutForm.duration}
                    onChange={(e) => setWorkoutForm({...workoutForm, duration: parseInt(e.target.value)})}
                    min="1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Calories</label>
                  <input
                    type="number"
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    value={workoutForm.calories}
                    onChange={(e) => setWorkoutForm({...workoutForm, calories: parseInt(e.target.value)})}
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Description</label>
                <textarea
                  className="w-full rounded-lg px-3 py-2 h-20 black-bg"
                  value={workoutForm.description}
                  onChange={(e) => setWorkoutForm({...workoutForm, description: e.target.value})}
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">Exercises (IDs or names)</label>
                <input
                  type="text"
                  className="w-full rounded-lg px-3 py-2 black-bg"
                  placeholder="Comma separated exercise IDs"
                  value={workoutForm.exercises.join(', ')}
                  onChange={(e) => setWorkoutForm({...workoutForm, exercises: e.target.value.split(',').map(s => s.trim())})}
                />
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-outline px-6 py-2 rounded-lg black-card"
                  onClick={() => {
                    setShowAddWorkoutModal(false);
                    setShowEditWorkoutModal(false);
                    resetWorkoutForm();
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary px-6 py-2 rounded-lg">
                  {showEditWorkoutModal ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* Add/Edit Exercise Modal - Pure Black */}
      {(showAddExerciseModal || showEditExerciseModal) && (
        <>
          <div className="modal-overlay" onClick={() => {
            setShowAddExerciseModal(false);
            setShowEditExerciseModal(false);
            resetExerciseForm();
          }}></div>
          <div className="modal-content black-card">
            <div className="modal-header">
              <h3 className="text-xl font-bold text-white">{showEditExerciseModal ? 'Edit Exercise' : 'Add Exercise'}</h3>
              <button className="modal-close" onClick={() => {
                setShowAddExerciseModal(false);
                setShowEditExerciseModal(false);
                resetExerciseForm();
              }}>
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>

            <form onSubmit={showEditExerciseModal ? handleUpdateExercise : handleCreateExercise}>
              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Exercise Name *</label>
                <input
                  type="text"
                  className="w-full rounded-lg px-3 py-2 black-bg"
                  value={exerciseForm.name}
                  onChange={(e) => setExerciseForm({...exerciseForm, name: e.target.value})}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Target Muscles *</label>
                  <input
                    type="text"
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    placeholder="e.g., Chest, Triceps"
                    value={exerciseForm.target}
                    onChange={(e) => setExerciseForm({...exerciseForm, target: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Difficulty</label>
                  <select
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    value={exerciseForm.difficulty}
                    onChange={(e) => setExerciseForm({...exerciseForm, difficulty: e.target.value})}
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Sets</label>
                  <input
                    type="number"
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    value={exerciseForm.sets}
                    onChange={(e) => setExerciseForm({...exerciseForm, sets: parseInt(e.target.value)})}
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Reps</label>
                  <input
                    type="number"
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    value={exerciseForm.reps}
                    onChange={(e) => setExerciseForm({...exerciseForm, reps: parseInt(e.target.value)})}
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Duration (sec)</label>
                  <input
                    type="number"
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    value={exerciseForm.duration || ''}
                    onChange={(e) => setExerciseForm({...exerciseForm, duration: e.target.value ? parseInt(e.target.value) : null})}
                    min="0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Rest (sec)</label>
                  <input
                    type="number"
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    value={exerciseForm.rest}
                    onChange={(e) => setExerciseForm({...exerciseForm, rest: parseInt(e.target.value)})}
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Weight (kg)</label>
                  <input
                    type="number"
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    value={exerciseForm.weight || ''}
                    onChange={(e) => setExerciseForm({...exerciseForm, weight: e.target.value ? parseInt(e.target.value) : null})}
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Calories</label>
                  <input
                    type="number"
                    className="w-full rounded-lg px-3 py-2 black-bg"
                    value={exerciseForm.calories || ''}
                    onChange={(e) => setExerciseForm({...exerciseForm, calories: e.target.value ? parseInt(e.target.value) : null})}
                    min="0"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm text-gray-400 mb-2">Demo Video URL</label>
                <input
                  type="url"
                  className="w-full rounded-lg px-3 py-2 black-bg"
                  placeholder="https://..."
                  value={exerciseForm.demoVideo}
                  onChange={(e) => setExerciseForm({...exerciseForm, demoVideo: e.target.value})}
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">Instructions</label>
                <textarea
                  className="w-full rounded-lg px-3 py-2 h-20 black-bg"
                  placeholder="Step-by-step instructions..."
                  value={exerciseForm.instructions}
                  onChange={(e) => setExerciseForm({...exerciseForm, instructions: e.target.value})}
                />
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-outline px-6 py-2 rounded-lg black-card"
                  onClick={() => {
                    setShowAddExerciseModal(false);
                    setShowEditExerciseModal(false);
                    resetExerciseForm();
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary px-6 py-2 rounded-lg">
                  {showEditExerciseModal ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* Styles */}
      <style jsx>{`
        .dark-mode {
          background-color: #000000;
          color: #f3f4f6;
        }

        .light-mode {
          background-color: #f3f4f6;
          color: #111827;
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

        .admin-topbar {
          background: #000000;
          border-bottom: 1px solid #1f2937;
        }

        .btn-primary {
          background: #3b82f6;
          color: white;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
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
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-outline:hover {
          background: #1f2937;
        }

        .user-menu {
          display: flex;
          align-items: center;
          padding: 0.5rem 1rem;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .user-menu:hover {
          border-color: #3b82f6;
        }

        .stat-card-mini {
          padding: 0.75rem 1.5rem;
          border-radius: 0.75rem;
          text-align: right;
          min-width: 120px;
        }

        .accent-green {
          color: #10b981;
        }

        .accent-blue {
          color: #3b82f6;
        }

        .table-header {
          background: #000000;
          border-bottom: 1px solid #1f2937;
        }

        .table-row {
          background: #000000;
        }

        .table-row:hover {
          background: #0a0a0a;
        }

        .workout-badge {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .badge-cardio {
          background: rgba(59, 130, 246, 0.2);
          color: #3b82f6;
        }

        .badge-strength {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
        }

        .badge-hiit {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .badge-yoga {
          background: rgba(139, 92, 246, 0.2);
          color: #8b5cf6;
        }

        .badge-cycling {
          background: rgba(245, 158, 11, 0.2);
          color: #f59e0b;
        }

        .badge-pilates {
          background: rgba(236, 72, 153, 0.2);
          color: #ec4899;
        }

        .action-btn {
          width: 32px;
          height: 32px;
          border-radius: 0.375rem;
          background: #000000;
          border: 1px solid #1f2937;
          color: #9ca3af;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .action-btn:hover {
          border-color: #3b82f6;
          color: #3b82f6;
        }

        .action-btn.delete:hover {
          border-color: #ef4444;
          color: #ef4444;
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
          z-index: 1000;
        }

        .modal-content {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: #000000;
          padding: 1.5rem;
          border-radius: 0.75rem;
          border: 1px solid #1f2937;
          min-width: 500px;
          max-width: 90vw;
          max-height: 90vh;
          overflow-y: auto;
          z-index: 1001;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .modal-close {
          background: none;
          border: none;
          color: #9ca3af;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 0.375rem;
          transition: all 0.2s;
        }

        .modal-close:hover {
          background: #1f2937;
          color: #f3f4f6;
        }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 1.5rem;
        }

        /* Form Elements */
        input, select, textarea {
          background: #000000;
          border: 1px solid #1f2937;
          color: #f3f4f6;
          transition: all 0.2s;
        }

        input:focus, select:focus, textarea:focus {
          border-color: #3b82f6;
          outline: none;
        }

        label {
          color: #9ca3af;
          font-size: 0.875rem;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .modal-content {
            min-width: 90%;
          }
        }
      `}</style>
    </>
  );
};

export default WorkoutsManagement;
