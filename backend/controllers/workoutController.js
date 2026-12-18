const Workout = require('../models/Workout');
const Profile = require('../models/Profile');

// @desc    Get all workouts for user
// @route   GET /api/workouts
// @access  Private
exports.getWorkouts = async (req, res) => {
  try {
    const { startDate, endDate, workoutType, sortBy = 'date', sortOrder = 'desc' } = req.query;
    
    let query = { user: req.user.id || req.user._id };
    
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    if (workoutType) {
      query.workoutType = workoutType;
    }

    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const workouts = await Workout.find(query)
      .sort(sort)
      .populate('user', 'name');

    res.json({
      success: true,
      count: workouts.length,
      data: workouts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get workout by ID
// @route   GET /api/workouts/:id
// @access  Private
exports.getWorkoutById = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      return res.status(404).json({
        success: false,
        error: 'Workout not found'
      });
    }

    // Check if user owns this workout
    if (workout.user.toString() !== (req.user.id || req.user._id)) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to access this workout'
      });
    }

    res.json({
      success: true,
      data: workout
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Create a new workout
// @route   POST /api/workouts
// @access  Private
exports.createWorkout = async (req, res) => {
  try {
    const {
      workoutType,
      name,
      duration,
      intensity,
      caloriesBurned,
      sets,
      reps,
      weight,
      distance,
      avgSpeed,
      heartRate,
      notes,
      date,
      time
    } = req.body;

    const workout = await Workout.create({
      user: req.user.id || req.user._id,
      workoutType,
      name,
      duration,
      intensity,
      caloriesBurned,
      sets,
      reps,
      weight,
      distance,
      avgSpeed,
      heartRate,
      notes,
      date,
      time
    });

    res.status(201).json({
      success: true,
      data: workout
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Update workout
// @route   PUT /api/workouts/:id
// @access  Private
exports.updateWorkout = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      return res.status(404).json({
        success: false,
        error: 'Workout not found'
      });
    }

    // Check if user owns this workout
    if (workout.user.toString() !== (req.user.id || req.user._id)) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to update this workout'
      });
    }

    const updatedWorkout = await Workout.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: updatedWorkout
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Delete workout
// @route   DELETE /api/workouts/:id
// @access  Private
exports.deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      return res.status(404).json({
        success: false,
        error: 'Workout not found'
      });
    }

    // Check if user owns this workout
    if (workout.user.toString() !== (req.user.id || req.user._id)) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to delete this workout'
      });
    }

    await Workout.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get workouts by date
// @route   GET /api/workouts/today/:userId
// @access  Private
exports.getWorkoutsByDate = async (req, res) => {
  try {
    const { userId } = req.params;
    const { date = new Date().toISOString().split('T')[0] } = req.query;

    // Check if user is accessing their own data or is admin
    if (userId !== (req.user.id || req.user._id) && !req.user.isAdmin) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to access this data'
      });
    }

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const workouts = await Workout.find({
      user: userId,
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    }).sort({ time: 1 });

    // Calculate daily totals
    const dailyTotals = workouts.reduce((acc, workout) => {
      acc.duration += workout.duration;
      acc.caloriesBurned += workout.caloriesBurned;
      acc.totalSets += workout.sets || 0;
      acc.totalReps += workout.reps || 0;
      return acc;
    }, {
      duration: 0,
      caloriesBurned: 0,
      totalSets: 0,
      totalReps: 0
    });

    res.json({
      success: true,
      date,
      workouts,
      dailyTotals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get workouts by type
// @route   GET /api/workouts/type/:type
// @access  Private
exports.getWorkoutsByType = async (req, res) => {
  try {
    const { type } = req.params;
    const { startDate, endDate } = req.query;

    let query = {
      user: req.user.id || req.user._id,
      workoutType: type
    };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const workouts = await Workout.find(query).sort({ date: -1 });

    res.json({
      success: true,
      workoutType: type,
      count: workouts.length,
      data: workouts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get workouts summary
// @route   GET /api/workouts/summary
// @access  Private
exports.getWorkoutsSummary = async (req, res) => {
  try {
    const { startDate, endDate, days = 7 } = req.query;

    let query = { user: req.user.id || req.user._id };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    } else {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(endDate.getDate() - days);
      query.date = {
        $gte: startDate,
        $lte: endDate
      };
    }

    const workouts = await Workout.find(query).sort({ date: -1 });

    // Group by date
    const dailySummary = workouts.reduce((acc, workout) => {
      const dateKey = workout.date.toISOString().split('T')[0];
      
      if (!acc[dateKey]) {
        acc[dateKey] = {
          date: dateKey,
          workouts: [],
          totalDuration: 0,
          totalCalories: 0,
          totalSets: 0,
          totalReps: 0
        };
      }

      acc[dateKey].workouts.push({
        workoutType: workout.workoutType,
        name: workout.name,
        duration: workout.duration,
        intensity: workout.intensity,
        caloriesBurned: workout.caloriesBurned
      });

      acc[dateKey].totalDuration += workout.duration;
      acc[dateKey].totalCalories += workout.caloriesBurned;
      acc[dateKey].totalSets += workout.sets || 0;
      acc[dateKey].totalReps += workout.reps || 0;

      return acc;
    }, {});

    const summaryArray = Object.values(dailySummary).sort((a, b) => b.date.localeCompare(a.date));

    // Calculate overall averages
    const totalDays = summaryArray.length;
    const avgDuration = summaryArray.reduce((sum, day) => sum + day.totalDuration, 0) / totalDays;
    const avgCalories = summaryArray.reduce((sum, day) => sum + day.totalCalories, 0) / totalDays;
    const avgSets = summaryArray.reduce((sum, day) => sum + day.totalSets, 0) / totalDays;
    const avgReps = summaryArray.reduce((sum, day) => sum + day.totalReps, 0) / totalDays;

    res.json({
      success: true,
      summary: summaryArray,
      averages: {
        avgDuration: Math.round(avgDuration),
        avgCalories: Math.round(avgCalories),
        avgSets: Math.round(avgSets),
        avgReps: Math.round(avgReps)
      },
      totalDays
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get workouts analytics
// @route   GET /api/workouts/analytics
// @access  Private
exports.getWorkoutsAnalytics = async (req, res) => {
  try {
    const { startDate, endDate, days = 30 } = req.query;

    let query = { user: req.user.id || req.user._id };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    } else {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(endDate.getDate() - days);
      query.date = {
        $gte: startDate,
        $lte: endDate
      };
    }

    const workouts = await Workout.find(query).sort({ date: 1 });

    // Calculate analytics
    const analytics = {
      totalWorkouts: workouts.length,
      avgDuration: 0,
      avgCaloriesPerWorkout: 0,
      avgIntensity: 0,
      workoutDistribution: {},
      performanceTrend: [],
      intensityDistribution: { low: 0, medium: 0, high: 0 },
      topWorkouts: [],
      consistency: null
    };

    if (workouts.length > 0) {
      // Calculate averages
      const totalDuration = workouts.reduce((sum, workout) => sum + workout.duration, 0);
      const totalCalories = workouts.reduce((sum, workout) => sum + workout.caloriesBurned, 0);
      const totalIntensity = workouts.reduce((sum, workout) => sum + (workout.intensity === 'low' ? 1 : workout.intensity === 'medium' ? 2 : 3), 0);

      analytics.avgDuration = Math.round(totalDuration / workouts.length);
      analytics.avgCaloriesPerWorkout = Math.round(totalCalories / workouts.length);
      analytics.avgIntensity = Math.round((totalIntensity / workouts.length) * 100) / 100;

      // Workout distribution by type
      workouts.forEach(workout => {
        analytics.workoutDistribution[workout.workoutType] = (analytics.workoutDistribution[workout.workoutType] || 0) + 1;
      });

      // Performance trend (daily)
      const dailyPerformance = workouts.reduce((acc, workout) => {
        const dateKey = workout.date.toISOString().split('T')[0];
        if (!acc[dateKey]) {
          acc[dateKey] = {
            date: dateKey,
            totalDuration: 0,
            totalCalories: 0,
            workoutCount: 0
          };
        }
        acc[dateKey].totalDuration += workout.duration;
        acc[dateKey].totalCalories += workout.caloriesBurned;
        acc[dateKey].workoutCount += 1;
        return acc;
      }, {});

      analytics.performanceTrend = Object.values(dailyPerformance).sort((a, b) => a.date.localeCompare(b.date));

      // Intensity distribution
      workouts.forEach(workout => {
        analytics.intensityDistribution[workout.intensity]++;
      });

      // Top workouts (by calories burned)
      analytics.topWorkouts = workouts
        .sort((a, b) => b.caloriesBurned - a.caloriesBurned)
        .slice(0, 10)
        .map(workout => ({
          name: workout.name,
          workoutType: workout.workoutType,
          caloriesBurned: workout.caloriesBurned,
          duration: workout.duration,
          intensity: workout.intensity
        }));

      // Consistency analysis
      const workoutDates = [...new Set(workouts.map(w => w.date.toISOString().split('T')[0]))];
      const dateRange = analytics.performanceTrend.length;
      const consistencyRate = dateRange > 0 ? (workoutDates.length / dateRange) * 100 : 0;

      analytics.consistency = {
        activeDays: workoutDates.length,
        totalDays: dateRange,
        consistencyRate: Math.round(consistencyRate),
        avgWorkoutsPerActiveDay: Math.round(workouts.length / workoutDates.length)
      };
    }

    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
