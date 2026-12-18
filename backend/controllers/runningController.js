const RunningSession = require('../models/RunningSession');
const Profile = require('../models/Profile');

// @desc    Get all running sessions for user
// @route   GET /api/running
// @access  Private
exports.getRunningSessions = async (req, res) => {
  try {
    const { startDate, endDate, routeType, sortBy = 'date', sortOrder = 'desc' } = req.query;
    
    let query = { userId: req.user.id };
    
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    if (routeType) {
      query.routeType = routeType;
    }

    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const runningSessions = await RunningSession.find(query)
      .sort(sort)
      .populate('userId', 'name');

    res.json({
      success: true,
      count: runningSessions.length,
      data: runningSessions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get running session by ID
// @route   GET /api/running/:id
// @access  Private
exports.getRunningSessionById = async (req, res) => {
  try {
    const runningSession = await RunningSession.findById(req.params.id);

    if (!runningSession) {
      return res.status(404).json({
        success: false,
        error: 'Running session not found'
      });
    }

    // Check if user owns this running session
    if (runningSession.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to access this running session'
      });
    }

    res.json({
      success: true,
      data: runningSession
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Create a new running session
// @route   POST /api/running
// @access  Private
exports.createRunningSession = async (req, res) => {
  try {
    const {
      distance,
      avgSpeed,
      calories,
      route,
      routeType,
      date,
      startTime,
      duration,
      pace,
      heartRate,
      elevation,
      weather,
      notes,
      sessionType,
      shoes
    } = req.body;

    const runningSession = await RunningSession.create({
      userId: req.user.id,
      distance,
      avgSpeed,
      calories,
      route,
      routeType,
      date,
      startTime,
      duration,
      pace,
      heartRate,
      elevation,
      weather,
      notes,
      sessionType,
      shoes
    });

    res.status(201).json({
      success: true,
      data: runningSession
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Update running session
// @route   PUT /api/running/:id
// @access  Private
exports.updateRunningSession = async (req, res) => {
  try {
    const runningSession = await RunningSession.findById(req.params.id);

    if (!runningSession) {
      return res.status(404).json({
        success: false,
        error: 'Running session not found'
      });
    }

    // Check if user owns this running session
    if (runningSession.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to update this running session'
      });
    }

    const updatedRunningSession = await RunningSession.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: updatedRunningSession
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Delete running session
// @route   DELETE /api/running/:id
// @access  Private
exports.deleteRunningSession = async (req, res) => {
  try {
    const runningSession = await RunningSession.findById(req.params.id);

    if (!runningSession) {
      return res.status(404).json({
        success: false,
        error: 'Running session not found'
      });
    }

    // Check if user owns this running session
    if (runningSession.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to delete this running session'
      });
    }

    await RunningSession.findByIdAndDelete(req.params.id);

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

// @desc    Get running sessions by date
// @route   GET /api/running/today/:userId
// @access  Private
exports.getRunningByDate = async (req, res) => {
  try {
    const { userId } = req.params;
    const { date = new Date().toISOString().split('T')[0] } = req.query;

    // Check if user is accessing their own data or is admin
    if (userId !== req.user.id && !req.user.isAdmin) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to access this data'
      });
    }

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const runningSessions = await RunningSession.find({
      userId,
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    }).sort({ startTime: 1 });

    // Calculate daily totals
    const dailyTotals = runningSessions.reduce((acc, session) => {
      acc.totalDistance += session.distance;
      acc.totalCalories += session.calories;
      acc.totalDuration += session.duration || 0;
      acc.totalSessions += 1;
      return acc;
    }, {
      totalDistance: 0,
      totalCalories: 0,
      totalDuration: 0,
      totalSessions: 0
    });

    res.json({
      success: true,
      date,
      runningSessions,
      dailyTotals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get running sessions by type
// @route   GET /api/running/type/:type
// @access  Private
exports.getRunningByType = async (req, res) => {
  try {
    const { type } = req.params;
    const { startDate, endDate } = req.query;

    let query = {
      userId: req.user.id,
      routeType: type
    };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const runningSessions = await RunningSession.find(query).sort({ date: -1, startTime: 1 });

    res.json({
      success: true,
      routeType: type,
      count: runningSessions.length,
      data: runningSessions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get running summary
// @route   GET /api/running/summary
// @access  Private
exports.getRunningSummary = async (req, res) => {
  try {
    const { startDate, endDate, days = 7 } = req.query;

    let query = { userId: req.user.id };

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

    const runningSessions = await RunningSession.find(query).sort({ date: -1 });

    // Group by date
    const dailySummary = runningSessions.reduce((acc, session) => {
      const dateKey = session.date.toISOString().split('T')[0];
      
      if (!acc[dateKey]) {
        acc[dateKey] = {
          date: dateKey,
          sessions: [],
          totalDistance: 0,
          totalCalories: 0,
          totalDuration: 0,
          avgSpeed: 0
        };
      }

      acc[dateKey].sessions.push({
        route: session.route,
        distance: session.distance,
        avgSpeed: session.avgSpeed,
        calories: session.calories,
        duration: session.duration,
        sessionType: session.sessionType
      });

      acc[dateKey].totalDistance += session.distance;
      acc[dateKey].totalCalories += session.calories;
      acc[dateKey].totalDuration += session.duration || 0;

      return acc;
    }, {});

    const summaryArray = Object.values(dailySummary).sort((a, b) => b.date.localeCompare(a.date));

    // Calculate overall averages
    const totalDays = summaryArray.length;
    const totalDistance = summaryArray.reduce((sum, day) => sum + day.totalDistance, 0);
    const totalCalories = summaryArray.reduce((sum, day) => sum + day.totalCalories, 0);
    const totalDuration = summaryArray.reduce((sum, day) => sum + day.totalDuration, 0);
    const totalSessions = summaryArray.reduce((sum, day) => sum + day.sessions.length, 0);

    res.json({
      success: true,
      summary: summaryArray,
      averages: {
        avgDistance: totalDays > 0 ? Math.round(totalDistance / totalDays * 100) / 100 : 0,
        avgCalories: totalDays > 0 ? Math.round(totalCalories / totalDays) : 0,
        avgDuration: totalDays > 0 ? Math.round(totalDuration / totalDays) : 0,
        avgSessionsPerDay: totalDays > 0 ? Math.round(totalSessions / totalDays) : 0
      },
      totals: {
        totalDistance,
        totalCalories,
        totalDuration,
        totalSessions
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

// @desc    Get running analytics
// @route   GET /api/running/analytics
// @access  Private
exports.getRunningAnalytics = async (req, res) => {
  try {
    const { startDate, endDate, days = 30 } = req.query;

    let query = { userId: req.user.id };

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

    const runningSessions = await RunningSession.find(query).sort({ date: 1 });

    // Calculate analytics
    const analytics = {
      totalSessions: runningSessions.length,
      avgDistance: 0,
      avgSpeed: 0,
      avgCalories: 0,
      avgDuration: 0,
      routeDistribution: {},
      performanceTrend: [],
      sessionTypeDistribution: {},
      paceDistribution: { under5: 0, fiveTo6: 0, sixTo7: 0, sevenTo8: 0, over8: 0 },
      topRoutes: [],
      consistency: null
    };

    if (runningSessions.length > 0) {
      // Calculate averages
      const totalDistance = runningSessions.reduce((sum, session) => sum + session.distance, 0);
      const totalSpeed = runningSessions.reduce((sum, session) => sum + session.avgSpeed, 0);
      const totalCalories = runningSessions.reduce((sum, session) => sum + session.calories, 0);
      const totalDuration = runningSessions.reduce((sum, session) => sum + (session.duration || 0), 0);

      analytics.avgDistance = Math.round(totalDistance / runningSessions.length * 100) / 100;
      analytics.avgSpeed = Math.round(totalSpeed / runningSessions.length * 10) / 10;
      analytics.avgCalories = Math.round(totalCalories / runningSessions.length);
      analytics.avgDuration = Math.round(totalDuration / runningSessions.length);

      // Route distribution
      runningSessions.forEach(session => {
        analytics.routeDistribution[session.routeType] = (analytics.routeDistribution[session.routeType] || 0) + 1;
      });

      // Performance trend (daily)
      const dailyPerformance = runningSessions.reduce((acc, session) => {
        const dateKey = session.date.toISOString().split('T')[0];
        if (!acc[dateKey]) {
          acc[dateKey] = {
            date: dateKey,
            totalDistance: 0,
            totalCalories: 0,
            sessionCount: 0,
            avgSpeed: 0
          };
        }
        acc[dateKey].totalDistance += session.distance;
        acc[dateKey].totalCalories += session.calories;
        acc[dateKey].sessionCount += 1;
        acc[dateKey].avgSpeed = (acc[dateKey].avgSpeed * (acc[dateKey].sessionCount - 1) + session.avgSpeed) / acc[dateKey].sessionCount;
        return acc;
      }, {});

      analytics.performanceTrend = Object.values(dailyPerformance).sort((a, b) => a.date.localeCompare(b.date));

      // Session type distribution
      runningSessions.forEach(session => {
        analytics.sessionTypeDistribution[session.sessionType] = (analytics.sessionTypeDistribution[session.sessionType] || 0) + 1;
      });

      // Pace distribution
      runningSessions.forEach(session => {
        if (session.pace) {
          const [minutes, seconds] = session.pace.split(':').map(Number);
          const paceInMinPerKm = minutes + seconds / 60;
          
          if (paceInMinPerKm < 5) analytics.paceDistribution.under5++;
          else if (paceInMinPerKm < 6) analytics.paceDistribution.fiveTo6++;
          else if (paceInMinPerKm < 7) analytics.paceDistribution.sixTo7++;
          else if (paceInMinPerKm < 8) analytics.paceDistribution.sevenTo8++;
          else analytics.paceDistribution.over8++;
        }
      });

      // Top routes
      const routeFrequency = {};
      runningSessions.forEach(session => {
        if (session.route) {
          routeFrequency[session.route] = (routeFrequency[session.route] || 0) + 1;
        }
      });
      
      analytics.topRoutes = Object.entries(routeFrequency)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([route, count]) => ({ route, count }));

      // Consistency analysis
      const sessionDates = [...new Set(runningSessions.map(s => s.date.toISOString().split('T')[0]))];
      const dateRange = analytics.performanceTrend.length;
      const consistencyRate = dateRange > 0 ? (sessionDates.length / dateRange) * 100 : 0;

      analytics.consistency = {
        activeDays: sessionDates.length,
        totalDays: dateRange,
        consistencyRate: Math.round(consistencyRate),
        avgSessionsPerActiveDay: Math.round(runningSessions.length / sessionDates.length)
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

// @desc    Get running recommendations
// @route   GET /api/running/recommendations
// @access  Private
exports.getRunningRecommendations = async (req, res) => {
  try {
    const { days = 14 } = req.query;

    const recommendations = await RunningSession.getRunningRecommendations(req.user.id, days);

    res.json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};