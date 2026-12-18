import { useState, useEffect } from 'react';
import {
  Dumbbell, CheckCircle, Filter, Plus, Edit, Trash2, Flame,
  ChevronLeft, ChevronRight, Loader, MinusCircle, Clock4,
  Target, Award, Clock, Info, PlayCircle, Image as ImageIcon,
  Search, X, Save, Database
} from 'lucide-react';
import gsap from 'gsap';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_BASE_URL = 'http://localhost:5000/api';

const Exercises = ({ onAddToWorkout }) => {
  const [exercises, setExercises] = useState([
    { 
      id: 1, 
      name: "Bench Press", 
      targetMuscle: "Chest",
      imageUrl: "/assets/1.mp4",
      instructions: "1. Lie flat on bench with feet on floor\n2. Grip bar slightly wider than shoulders\n3. Lower bar to chest level\n4. Press up explosively\n5. Keep elbows at 45° angle",
      sets: 4, 
      reps: "10 repetitions", 
      duration: "N/A",
      rest: "60 Seconds", 
      weight: "40 kg", 
      calories: "220 cal",
      difficulty: "Intermediate",
      status: "Completed" 
    },
    { 
      id: 2, 
      name: "Squats", 
      targetMuscle: "Legs",
      imageUrl: "/assets/7.mp4",
      instructions: "1. Stand with feet shoulder-width apart\n2. Keep chest up and back straight\n3. Lower hips back and down\n4. Go until thighs parallel to ground\n5. Drive through heels to stand up",
      sets: 3, 
      reps: "12 repetitions", 
      duration: "N/A",
      rest: "90 Seconds", 
      weight: "60 kg", 
      calories: "180 cal",
      difficulty: "Beginner",
      status: "Inprogress" 
    },
    { 
      id: 3, 
      name: "Plank", 
      targetMuscle: "Abs",
      imageUrl: "/assets/8.mp4",
      instructions: "1. Start in push-up position\n2. Bend elbows and rest on forearms\n3. Keep body in straight line\n4. Tighten core and glutes\n5. Hold position without sagging",
      sets: 3, 
      reps: "N/A", 
      duration: "60 seconds",
      rest: "45 Seconds", 
      weight: "Bodyweight", 
      calories: "90 cal",
      difficulty: "Beginner",
      status: "Completed" 
    },
    { 
      id: 4, 
      name: "Pull-ups", 
      targetMuscle: "Back",
      imageUrl: "/assets/3.mp4",
      instructions: "1. Hang from bar with wide overhand grip\n2. Pull shoulder blades down and back\n3. Pull chest towards bar\n4. Lower with control\n5. Fully extend arms at bottom",
      sets: 4, 
      reps: "8 repetitions", 
      duration: "N/A",
      rest: "90 Seconds", 
      weight: "Bodyweight", 
      calories: "150 cal",
      difficulty: "Advanced",
      status: "Not Started" 
    },
    { 
      id: 5, 
      name: "Shoulder Press", 
      targetMuscle: "Shoulders",
      imageUrl: "/assets/10.mp4",
      instructions: "1. Sit on bench with back support\n2. Hold dumbbells at shoulder height\n3. Press weights directly overhead\n4. Keep core tight\n5. Lower with control",
      sets: 3, 
      reps: "10 repetitions", 
      duration: "N/A",
      rest: "60 Seconds", 
      weight: "20 kg", 
      calories: "140 cal",
      difficulty: "Intermediate",
      status: "Inprogress" 
    },
    { 
      id: 6, 
      name: "Deadlifts", 
      targetMuscle: "Back",
      imageUrl: "/assets/2.mp4",
      instructions: "1. Stand with feet hip-width apart\n2. Bend at hips and knees to grip bar\n3. Keep back straight\n4. Drive through heels to stand up\n5. Lower bar with control",
      sets: 3, 
      reps: "8 repetitions", 
      duration: "N/A",
      rest: "120 Seconds", 
      weight: "80 kg", 
      calories: "200 cal",
      difficulty: "Advanced",
      status: "Skipped" 
    },
    { 
      id: 7, 
      name: "Leg Press", 
      targetMuscle: "Legs",
      imageUrl: "/assets/4.mp4",
      instructions: "1. Sit on machine with back against pad\n2. Place feet on platform shoulder-width\n3. Lower weight until knees at 90°\n4. Press through heels to return\n5. Don't lock knees at top",
      sets: 4, 
      reps: "12 repetitions", 
      duration: "N/A",
      rest: "60 Seconds", 
      weight: "120 kg", 
      calories: "160 cal",
      difficulty: "Beginner",
      status: "Completed" 
    },
    { 
      id: 8, 
      name: "Bicep Curls", 
      targetMuscle: "Arms",
      imageUrl: "/assets/5.mp4",
      instructions: "1. Hold dumbbells with palms facing up\n2. Keep elbows close to body\n3. Curl weights up to shoulders\n4. Squeeze biceps at top\n5. Lower with control",
      sets: 3, 
      reps: "15 repetitions", 
      duration: "N/A",
      rest: "45 Seconds", 
      weight: "12 kg", 
      calories: "100 cal",
      difficulty: "Beginner",
      status: "Completed" 
    },
    { 
      id: 9, 
      name: "Running", 
      targetMuscle: "Cardio",
      imageUrl: "/assets/9.mp4",
      instructions: "1. Start with light jog to warm up\n2. Maintain steady pace\n3. Land mid-foot, not heels\n4. Keep arms at 90° angle\n5. Breathe rhythmically",
      sets: 1, 
      reps: "N/A", 
      duration: "30 minutes",
      rest: "N/A", 
      weight: "-", 
      calories: "350 cal",
      difficulty: "Intermediate",
      status: "Inprogress" 
    },
    { 
      id: 10, 
      name: "Russian Twists", 
      targetMuscle: "Abs",
      imageUrl: "/assets/8.mp4",
      instructions: "1. Sit on floor, lean back slightly\n2. Lift feet off ground\n3. Hold weight with both hands\n4. Rotate torso side to side\n5. Touch weight to floor each side",
      sets: 3, 
      reps: "20 repetitions", 
      duration: "N/A",
      rest: "30 Seconds", 
      weight: "8 kg", 
      calories: "120 cal",
      difficulty: "Intermediate",
      status: "Not Started" 
    },
  ]);

  // Filter state
  const [filters, setFilters] = useState({
    search: '',
    targetMuscle: '',
    difficulty: '',
    status: ''
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [showInstructions, setShowInstructions] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  // Get unique values for filter dropdowns
  const targetMuscles = [...new Set(exercises.map(ex => ex.targetMuscle))];
  const difficulties = [...new Set(exercises.map(ex => ex.difficulty))];
  const statuses = [...new Set(exercises.map(ex => ex.status))];

  // Filter exercises based on filters
  const filteredExercises = exercises.filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(filters.search.toLowerCase());
    const matchesMuscle = filters.targetMuscle ? ex.targetMuscle === filters.targetMuscle : true;
    const matchesDifficulty = filters.difficulty ? ex.difficulty === filters.difficulty : true;
    const matchesStatus = filters.status ? ex.status === filters.status : true;
    return matchesSearch && matchesMuscle && matchesDifficulty && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredExercises.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentExercises = filteredExercises.slice(startIndex, startIndex + itemsPerPage);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const handleAddToWorkout = async (exercise) => {
    try {
      setIsSaving(true);
      
      // Save to localStorage for WorkoutTracker to use
      const customExercises = JSON.parse(localStorage.getItem('customExercises') || '[]');
      
      const exerciseData = {
        id: Date.now(),
        name: exercise.name,
        targetMuscle: exercise.targetMuscle,
        difficulty: exercise.difficulty,
        defaultSets: exercise.sets,
        defaultReps: parseInt(exercise.reps) || 10,
        defaultDuration: exercise.duration !== 'N/A' ? parseInt(exercise.duration) : null,
        defaultRest: parseInt(exercise.rest) || 60,
        caloriesPerSet: parseInt(exercise.calories) / (exercise.sets || 3) || 5,
        caloriesPerMin: exercise.duration !== 'N/A' ? parseInt(exercise.calories) / (parseInt(exercise.duration) / 60) : 8,
        type: exercise.duration !== 'N/A' ? 'duration' : 'reps'
      };
      
      // Check if already exists
      const exists = customExercises.some(ex => ex.name === exercise.name);
      if (!exists) {
        customExercises.push(exerciseData);
        localStorage.setItem('customExercises', JSON.stringify(customExercises));
      }
      
      toast.success(`"${exercise.name}" successfully added! You can now use it in Workout Tracker.`, {
        position: 'top-right',
        autoClose: 3000,
        theme: 'dark'
      });
      
      // Try API save in background (optional)
      const token = localStorage.getItem('accessToken');
      if (token) {
        try {
          await axios.post(`${API_BASE_URL}/exercises`, {
            name: exercise.name,
            targetMuscle: exercise.targetMuscle,
            difficulty: exercise.difficulty,
            sets: exercise.sets,
            reps: exercise.reps,
            duration: exercise.duration,
            rest: exercise.rest,
            weight: exercise.weight,
            calories: exercise.calories,
            instructions: exercise.instructions,
            imageUrl: exercise.imageUrl,
            status: exercise.status || 'Not Started',
            type: 'strength'
          }, {
            headers: { Authorization: `Bearer ${token}` }
          });
        } catch (error) {
          console.log('API save failed, but saved locally');
        }
      }
      
      if (onAddToWorkout) {
        onAddToWorkout(exercise);
      }
    } catch (error) {
      console.error('Error saving exercise:', error);
      toast.error(`Error saving "${exercise.name}". Please try again.`, {
        position: 'top-right',
        autoClose: 3000,
        theme: 'dark'
      });
    } finally {
      setIsSaving(false);
    }
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      targetMuscle: '',
      difficulty: '',
      status: ''
    });
  };

  const getStatusInfo = (status) => {
    switch(status) {
      case 'Completed':
        return { class: 'status-completed', icon: <CheckCircle size={14} /> };
      case 'Inprogress':
        return { class: 'status-inprogress', icon: <Loader size={14} className="animate-spin" /> };
      case 'Skipped':
        return { class: 'status-skipped', icon: <MinusCircle size={14} /> };
      case 'Not Started':
        return { class: 'status-notstarted', icon: <Clock4 size={14} /> };
      default:
        return { class: 'status-notstarted', icon: <Clock4 size={14} /> };
    }
  };

  const getDifficultyBadge = (difficulty) => {
    switch(difficulty) {
      case 'Beginner':
        return <span className="px-2 py-0.5 bg-green-900/30 text-green-400 rounded-full text-xs font-medium">Beginner</span>;
      case 'Intermediate':
        return <span className="px-2 py-0.5 bg-yellow-900/30 text-yellow-400 rounded-full text-xs font-medium">Intermediate</span>;
      case 'Advanced':
        return <span className="px-2 py-0.5 bg-red-900/30 text-red-400 rounded-full text-xs font-medium">Advanced</span>;
      default:
        return <span className="px-2 py-0.5 bg-gray-700 text-gray-300 rounded-full text-xs">Unknown</span>;
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 font-inter">
      <ToastContainer />
      <div className="container mx-auto p-4 md:p-6">
        <div className="mb-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <StatCard title="Total Exercises" value={exercises.length} color="blue" icon={<Dumbbell size={24} />} />
            <StatCard title="Completed" value={exercises.filter(e => e.status === 'Completed').length} color="green" icon={<CheckCircle size={24} />} />
            <StatCard title="Calories Burned" value="1,710" color="red" icon={<Flame size={24} />} />
            <StatCard title="Active" value="70%" color="blue" percentage={70} />
          </div>

          {/* Filters Section */}
          <div className="mb-6 flex flex-col md:flex-row gap-3 items-start md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                placeholder="Search exercises..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full bg-gray-900 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            
            <select
              value={filters.targetMuscle}
              onChange={(e) => setFilters({ ...filters, targetMuscle: e.target.value })}
              className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="">All Muscles</option>
              {targetMuscles.map(muscle => (
                <option key={muscle} value={muscle}>{muscle}</option>
              ))}
            </select>

            <select
              value={filters.difficulty}
              onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
              className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="">All Difficulties</option>
              {difficulties.map(diff => (
                <option key={diff} value={diff}>{diff}</option>
              ))}
            </select>

            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="">All Statuses</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>

            {(filters.search || filters.targetMuscle || filters.difficulty || filters.status) && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors"
              >
                <X size={18} />
                <span className="text-sm">Clear</span>
              </button>
            )}
          </div>

          {/* Exercises Table */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-0 flex items-center">
                <Dumbbell className="mr-2 text-blue-400" size={24} />
                Exercises Library
              </h2>
              {/* Removed Add Exercise button */}
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-xl border border-gray-800 shadow-lg custom-scrollbar">
              <table className="w-full min-w-[1400px]">
                <thead className="glass-effect">
                  <tr>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">EXERCISE</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">TARGET</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">DEMO</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">HOW TO DO IT</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">SETS</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">REPS</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">DURATION</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">REST</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">WEIGHT</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">CALORIES</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">DIFFICULTY</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">STATUS</th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-300 text-sm">ADD TO WORKOUT</th>
                  </tr>
                </thead>
                <tbody className="bg-black">
                  {currentExercises.map((exercise) => {
                    const statusInfo = getStatusInfo(exercise.status);
                    return (
                      <tr key={exercise.id} className="table-row border-b border-gray-800 hover:bg-gray-900/50 transition-colors">
                        <td className="py-3 px-3">
                          <div className="font-medium text-white">{exercise.name}</div>
                        </td>
                        <td className="py-3 px-3">
                          <span className="flex items-center text-xs text-gray-300">
                            <Target size={12} className="mr-1 text-blue-400" />
                            {exercise.targetMuscle}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <button
                            onClick={() => setShowInstructions(exercise)}
                            className="flex items-center text-purple-400 hover:text-purple-300 transition-colors"
                          >
                            <ImageIcon size={14} className="mr-1" />
                            <span className="text-xs">View Demo</span>
                          </button>
                        </td>
                        <td className="py-3 px-3 max-w-[200px]">
                          <div className="group relative">
                            <button
                              onClick={() => setShowInstructions(exercise)}
                              className="flex items-center text-blue-400 hover:text-blue-300 transition-colors"
                            >
                              <Info size={14} className="mr-1" />
                              <span className="text-xs">View Steps</span>
                            </button>
                            {/* Preview on hover */}
                            <div className="absolute left-0 top-6 hidden group-hover:block z-10">
                              <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-xl max-w-xs mt-1">
                                <p className="text-xs text-gray-300 whitespace-pre-line line-clamp-3">
                                  {exercise.instructions.split('\n').slice(0, 2).join('\n')}...
                                </p>
                                <span className="text-blue-400 text-xs mt-1 block">Click to see full instructions</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-sm">{exercise.sets}</td>
                        <td className="py-3 px-3 text-sm">{exercise.reps}</td>
                        <td className="py-3 px-3">
                          {exercise.duration !== "N/A" ? (
                            <span className="flex items-center text-xs">
                              <Clock size={12} className="mr-1 text-purple-400" />
                              {exercise.duration}
                            </span>
                          ) : '-'}
                        </td>
                        <td className="py-3 px-3 text-sm">{exercise.rest}</td>
                        <td className="py-3 px-3 text-sm">{exercise.weight}</td>
                        <td className="py-3 px-3">
                          <span className="text-sm font-medium text-yellow-400">{exercise.calories}</span>
                        </td>
                        <td className="py-3 px-3">
                          {getDifficultyBadge(exercise.difficulty)}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`${statusInfo.class} px-2 py-1 rounded-full text-xs font-medium inline-flex items-center whitespace-nowrap`}>
                            {statusInfo.icon}
                            <span className="ml-1">{exercise.status}</span>
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <button
                            onClick={() => handleAddToWorkout(exercise)}
                            className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                            title="Add to Workout"
                          >
                            <Plus size={14} />
                            <span>Add</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {filteredExercises.length > 0 ? (
              <div className="flex flex-col md:flex-row justify-between items-center mt-6 py-4">
                <div className="text-gray-400 mb-4 md:mb-0 text-sm">
                  Showing <span className="text-white">{startIndex + 1}</span> to{' '}
                  <span className="text-white">
                    {Math.min(startIndex + itemsPerPage, filteredExercises.length)}
                  </span>{' '}
                  of <span className="text-white font-semibold">{filteredExercises.length}</span> exercises
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className={`pagination-btn glass-effect text-white px-3 py-2 rounded-lg ${
                      currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'
                    }`}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`pagination-btn glass-effect px-3 py-2 rounded-lg text-sm ${
                        currentPage === page 
                          ? 'active bg-blue-600 text-white' 
                          : 'text-white hover:bg-gray-800'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button 
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    disabled={currentPage === totalPages}
                    className={`pagination-btn glass-effect text-white px-3 py-2 rounded-lg ${
                      currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'
                    }`}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                No exercises match your filters.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Instructions Modal with Image/GIF */}
      {showInstructions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-3xl rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4 sticky top-0 bg-gray-900 pb-2 border-b border-gray-800">
              <h3 className="text-lg font-bold text-white flex items-center">
                <PlayCircle size={20} className="mr-2 text-blue-400" />
                {showInstructions.name}
              </h3>
              <button
                onClick={() => setShowInstructions(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
            
            {/* Image/GIF/Video Section */}
            <div className="mb-6 rounded-lg overflow-hidden bg-gray-800 border border-gray-700">
              <div className="relative w-full" style={{ height: '400px' }}>
                {showInstructions.imageUrl.endsWith('.mp4') ? (
                  <video 
                    src={showInstructions.imageUrl} 
                    className="w-full h-full"
                    style={{ objectFit: 'fill' }}
                    controls
                    autoPlay
                    loop
                    muted
                  />
                ) : (
                  <img 
                    src={showInstructions.imageUrl} 
                    alt={`${showInstructions.name} demo`}
                    className="w-full h-full"
                    style={{ objectFit: 'fill' }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/600x400?text=Demo+Image+Not+Available";
                    }}
                  />
                )}
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  ⚡ Demo {showInstructions.imageUrl.endsWith('.mp4') ? 'Video' : 'GIF'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left Column - Exercise Details */}
              <div>
                <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                  <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                    <Target size={14} className="mr-2 text-blue-400" />
                    Exercise Details
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Target Muscle:</span>
                      <span className="text-white font-medium">{showInstructions.targetMuscle}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Difficulty:</span>
                      <span>{getDifficultyBadge(showInstructions.difficulty)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Sets:</span>
                      <span className="text-white font-medium">{showInstructions.sets}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Reps:</span>
                      <span className="text-white font-medium">{showInstructions.reps}</span>
                    </div>
                    {showInstructions.duration !== "N/A" && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Duration:</span>
                        <span className="text-white font-medium">{showInstructions.duration}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Rest:</span>
                      <span className="text-white font-medium">{showInstructions.rest}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Weight:</span>
                      <span className="text-white font-medium">{showInstructions.weight}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Calories:</span>
                      <span className="text-yellow-400 font-medium">{showInstructions.calories}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Instructions */}
              <div>
                <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                  <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                    <Info size={14} className="mr-2 text-blue-400" />
                    Step-by-Step Instructions
                  </h4>
                  <div className="space-y-3">
                    {showInstructions.instructions.split('\n').map((step, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-red-900/30 text-red-400 text-xs flex items-center justify-center font-medium">
                          {index + 1}
                        </span>
                        <p className="text-sm text-gray-300">{step.replace(/^\d+\.\s*/, '')}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => {
                  handleAddToWorkout(showInstructions);
                  setShowInstructions(null);
                }}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Plus size={16} />
                Add to Workout
              </button>
              <button
                onClick={() => setShowInstructions(null)}
                className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Removed Edit Modal */}

      {/* Custom CSS */}
      <style jsx>{`
        .glass-effect {
          background: rgba(17, 25, 40, 0.75);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .status-completed {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }
        
        .status-inprogress {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
        }
        
        .status-skipped {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }
        
        .status-notstarted {
          background: rgba(156, 163, 175, 0.1);
          color: #9ca3af;
        }
        
        .card-hover {
          transition: all 0.3s ease;
        }
        
        .card-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px -10px rgba(59, 130, 246, 0.3);
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          height: 8px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1f2937;
          border-radius: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #4b5563;
          border-radius: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6b7280;
        }
        
        .table-row {
          transition: all 0.2s ease;
        }
        
        .pagination-btn {
          transition: all 0.2s ease;
        }
        
        .pagination-btn.active {
          background: #3b82f6;
          color: white;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .aspect-video {
          aspect-ratio: 16/9;
        }
      `}</style>
    </div>
  );
};

const StatCard = ({ title, value, color, icon, percentage }) => {
  const colorClasses = {
    blue: { bg: "bg-blue-900/30", text: "text-blue-400", ring: "ring-blue-500/20" },
    green: { bg: "bg-green-900/30", text: "text-green-400", ring: "ring-green-500/20" },
    red: { bg: "bg-red-900/30", text: "text-red-400", ring: "ring-red-500/20" },
  };

  const colors = colorClasses[color] || colorClasses.blue;

  return (
    <div className={`glass-effect rounded-xl p-4 shadow-lg card-hover ${colors.ring}`}>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
        </div>
        {percentage ? (
          <div className="relative w-12 h-12">
            <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
              <circle
                cx="18"
                cy="18"
                r="15.9155"
                fill="none"
                stroke="#1f2937"
                strokeWidth="3"
              />
              <circle
                cx="18"
                cy="18"
                r="15.9155"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                strokeDasharray={`${percentage}, 100`}
                strokeLinecap="round"
              />
              <text
                x="18"
                y="20.5"
                textAnchor="middle"
                fill="#3b82f6"
                fontSize="8"
                fontWeight="bold"
                transform="rotate(90 18 18)"
              >
                {percentage}%
              </text>
            </svg>
          </div>
        ) : (
          <div className={`w-12 h-12 rounded-full ${colors.bg} flex items-center justify-center ring-2 ${colors.ring}`}>
            <div className={colors.text}>{icon}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Exercises;

