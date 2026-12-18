const mongoose = require('mongoose');

const runningSessionSchema = new mongoose.Schema({
  // Reference to User
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Please add user ID'],
    index: true
  },
  
  // Running Session Details
  distance: {
    type: Number,
    required: [true, 'Please add distance'],
    min: [0.1, 'Distance must be at least 0.1 km'],
    max: [100, 'Distance cannot exceed 100 km'],
    validate: {
      validator: function(value) {
        return value % 0.01 === 0; // Allow precision to 2 decimal places
      },
      message: 'Distance should be precise to 2 decimal places'
    }
  },
  
  // Average Speed in km/h
  avgSpeed: {
    type: Number,
    required: [true, 'Please add average speed'],
    min: [1, 'Average speed must be at least 1 km/h'],
    max: [50, 'Average speed cannot exceed 50 km/h'],
    validate: {
      validator: function(value) {
        return value % 0.1 === 0; // Allow precision to 1 decimal place
      },
      message: 'Speed should be precise to 1 decimal place'
    }
  },
  
  // Calories Burned
  calories: {
    type: Number,
    required: [true, 'Please add calories burned'],
    min: [10, 'Calories burned must be at least 10'],
    max: [2000, 'Calories burned cannot exceed 2000']
  },
  
  // Route Information
  route: {
    type: String,
    required: false,
    trim: true,
    maxlength: [200, 'Route name cannot exceed 200 characters']
  },
  
  // Route Type
  routeType: {
    type: String,
    required: false,
    enum: ['road', 'trail', 'track', 'treadmill', 'park', 'mountain', 'urban'],
    default: 'road'
  },
  
  // Session Date and Time
  date: {
    type: Date,
    required: [true, 'Please add session date'],
    default: Date.now
  },
  
  // Optional Start Time
  startTime: {
    type: String,
    required: false,
    validate: {
      validator: function(value) {
        // Basic time format validation (HH:MM)
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(value);
      },
      message: 'Start time must be in HH:MM format'
    }
  },
  
  // Duration in minutes
  duration: {
    type: Number,
    required: false,
    min: [1, 'Duration must be at least 1 minute'],
    max: [300, 'Duration cannot exceed 300 minutes']
  },
  
  // Pace (minutes per kilometer)
  pace: {
    type: String,
    required: false,
    validate: {
      validator: function(value) {
        // Basic pace format validation (MM:SS)
        return /^([0-5]?[0-9]):([0-5][0-9])$/.test(value);
      },
      message: 'Pace must be in MM:SS format'
    }
  },
  
  // Heart Rate Data
  heartRate: {
    resting: { type: Number, min: 30, max: 120 },
    average: { type: Number, min: 30, max: 220 },
    peak: { type: Number, min: 30, max: 220 }
  },
  
  // Elevation Data
  elevation: {
    gain: { type: Number, min: 0, max: 3000 }, // meters
    loss: { type: Number, min: 0, max: 3000 }, // meters
    maxAltitude: { type: Number, min: 0, max: 8000 }, // meters
    minAltitude: { type: Number, min: 0, max: 8000 } // meters
  },
  
  // Weather Conditions
  weather: {
    temperature: { type: Number, min: -30, max: 50 }, // Celsius
    humidity: { type: Number, min: 0, max: 100 }, // percentage
    condition: {
      type: String,
      enum: ['sunny', 'cloudy', 'rainy', 'snowy', 'windy', 'foggy']
    }
  },
  
  // Running Notes
  notes: {
    type: String,
    required: false,
    maxlength: [500, 'Notes cannot exceed 500 characters'],
    trim: true
  },
  
  // Session Type
  sessionType: {
    type: String,
    required: false,
    enum: ['easy', 'tempo', 'interval', 'long_run', 'recovery', 'race'],
    default: 'easy'
  },
  
  // Running Shoes Used
  shoes: {
    type: String,
    required: false,
    trim: true,
    maxlength: [100, 'Shoe name cannot exceed 100 characters']
  },
  
  // GPS Data (optional)
  gpsData: {
    type: {
      type: String,
      enum: ['LineString'],
      default: 'LineString'
    },
    coordinates: {
      type: [[Number]],
      default: []
    }
  },
  
  // Metadata
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient querying by user and date
runningSessionSchema.index({ userId: 1, date: -1 });
runningSessionSchema.index({ userId: 1, distance: -1 });
runningSessionSchema.index({ userId: 1, avgSpeed: -1 });
runningSessionSchema.index({ userId: 1, routeType: 1 });

// 2D spatial index for GPS coordinates
runningSessionSchema.index({ gpsData: '2dsphere' });

// Update the updatedAt field before saving
runningSessionSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Static method to get daily running summary
runningSessionSchema.statics.getDailySummary = async function(userId, date) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);
  
  const summary = await this.aggregate([
    {
      $match: {
        userId: userId,
        date: {
          $gte: startOfDay,
          $lte: endOfDay
        }
      }
    },
    {
      $group: {
        _id: null,
        totalSessions: { $sum: 1 },
        totalDistance: { $sum: '$distance' },
        totalCalories: { $sum: '$calories' },
        totalDuration: { $sum: '$duration' },
        avgSpeed: { $avg: '$avgSpeed' },
        avgPace: {
          $avg: {
            $divide: ['$duration', '$distance']
          }
        }
      }
    }
  ]);
  
  return summary.length > 0 ? summary[0] : {
    totalSessions: 0,
    totalDistance: 0,
    totalCalories: 0,
    totalDuration: 0,
    avgSpeed: 0,
    avgPace: 0
  };
};

// Static method to get weekly running statistics
runningSessionSchema.statics.getWeeklyStats = async function(userId, startDate) {
  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);
  
  const stats = await this.aggregate([
    {
      $match: {
        userId: userId,
        date: {
          $gte: startDate,
          $lte: endDate
        }
      }
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
        sessions: { $sum: 1 },
        distance: { $sum: '$distance' },
        calories: { $sum: '$calories' },
        duration: { $sum: '$duration' },
        avgSpeed: { $avg: '$avgSpeed' }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);
  
  return stats;
};

// Static method to get route analysis
runningSessionSchema.statics.getRouteAnalysis = async function(userId, startDate, endDate) {
  const analysis = await this.aggregate([
    {
      $match: {
        userId: userId,
        date: {
          $gte: startDate,
          $lte: endDate
        }
      }
    },
    {
      $group: {
        _id: '$routeType',
        count: { $sum: 1 },
        totalDistance: { $sum: '$distance' },
        totalCalories: { $sum: '$calories' },
        avgSpeed: { $avg: '$avgSpeed' },
        avgDuration: { $avg: '$duration' },
        favoriteRoute: {
          $first: '$route'
        }
      }
    },
    {
      $sort: { count: -1 }
    }
  ]);
  
  return analysis;
};

// Static method to get performance trends
runningSessionSchema.statics.getPerformanceTrends = async function(userId, days = 14) {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - days);
  
  const trends = await this.aggregate([
    {
      $match: {
        userId: userId,
        date: {
          $gte: startDate,
          $lte: endDate
        }
      }
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
        avgDistance: { $avg: '$distance' },
        avgSpeed: { $avg: '$avgSpeed' },
        avgCalories: { $avg: '$calories' },
        maxDistance: { $max: '$distance' },
        bestSpeed: { $max: '$avgSpeed' }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);
  
  return trends;
};

// Static method to get running consistency analysis
runningSessionSchema.statics.getConsistencyAnalysis = async function(userId, days = 7) {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - days);
  
  const consistency = await this.aggregate([
    {
      $match: {
        userId: userId,
        date: {
          $gte: startDate,
          $lte: endDate
        }
      }
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
        sessions: { $sum: 1 },
        distance: { $sum: '$distance' },
        calories: { $sum: '$calories' }
      }
    },
    {
      $group: {
        _id: null,
        activeDays: { $sum: 1 },
        totalSessions: { $sum: '$sessions' },
        totalDistance: { $sum: '$distance' },
        totalCalories: { $sum: '$calories' },
        avgSessionsPerDay: { $avg: '$sessions' },
        avgDistancePerDay: { $avg: '$distance' }
      }
    }
  ]);
  
  return consistency.length > 0 ? consistency[0] : {
    activeDays: 0,
    totalSessions: 0,
    totalDistance: 0,
    totalCalories: 0,
    avgSessionsPerDay: 0,
    avgDistancePerDay: 0
  };
};

// Static method to get running recommendations
runningSessionSchema.statics.getRunningRecommendations = async function(userId, days = 14) {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - days);
  
  const consistency = await this.getConsistencyAnalysis(userId, days);
  const routeAnalysis = await this.getRouteAnalysis(userId, startDate, endDate);
  const performanceTrends = await this.getPerformanceTrends(userId, days);
  
  const recommendations = [];
  
  // Analyze running frequency
  if (consistency.activeDays < Math.ceil(days / 3)) {
    recommendations.push({
      type: 'frequency',
      message: `Only ${consistency.activeDays} running days in ${days} days. Consider increasing running frequency for better endurance.`,
      priority: 'high'
    });
  }
  
  // Analyze distance progression
  if (performanceTrends.length >= 3) {
    const recentAvg = performanceTrends.slice(-3).reduce((sum, day) => sum + day.avgDistance, 0) / 3;
    const previousAvg = performanceTrends.slice(0, 3).reduce((sum, day) => sum + day.avgDistance, 0) / 3;
    
    if (recentAvg > previousAvg * 1.2) {
      recommendations.push({
        type: 'progression',
        message: 'Significant distance increase detected. Ensure adequate recovery to prevent injury.',
        priority: 'medium'
      });
    }
  }
  
  // Analyze route variety
  const roadCount = routeAnalysis.find(r => r._id === 'road')?.count || 0;
  const trailCount = routeAnalysis.find(r => r._id === 'trail')?.count || 0;
  
  if (roadCount > 0 && trailCount === 0) {
    recommendations.push({
      type: 'variety',
      message: 'Consider adding trail runs to improve balance and reduce impact on joints.',
      priority: 'medium'
    });
  }
  
  // Analyze speed trends
  if (performanceTrends.length >= 5) {
    const recentSpeed = performanceTrends.slice(-3).reduce((sum, day) => sum + day.avgSpeed, 0) / 3;
    const olderSpeed = performanceTrends.slice(0, 3).reduce((sum, day) => sum + day.avgSpeed, 0) / 3;
    
    if (recentSpeed < olderSpeed * 0.95) {
      recommendations.push({
        type: 'performance',
        message: 'Decreasing speed trend detected. Consider incorporating speed work or checking for overtraining.',
        priority: 'medium'
      });
    }
  }
  
  return {
    consistency,
    routeAnalysis,
    performanceTrends,
    recommendations
  };
};

module.exports = mongoose.model('RunningSession', runningSessionSchema);