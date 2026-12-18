const mongoose = require('mongoose');

const heartRateLogSchema = new mongoose.Schema({
  // Reference to User
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Please add user ID'],
    index: true
  },
  
  // Heart Rate in BPM (Beats Per Minute)
  bpm: {
    type: Number,
    required: [true, 'Please add heart rate'],
    min: [30, 'Heart rate cannot be below 30 BPM'],
    max: [220, 'Heart rate cannot exceed 220 BPM'],
    validate: {
      validator: function(value) {
        return Number.isInteger(value); // Heart rate should be whole numbers
      },
      message: 'Heart rate must be a whole number'
    }
  },
  
  // Heart Rate Type/Context
  type: {
    type: String,
    required: false,
    enum: ['resting', 'active', 'peak', 'recovery', 'sleeping'],
    default: 'resting'
  },
  
  // Date and Time of measurement
  date: {
    type: Date,
    required: [true, 'Please add measurement date'],
    default: Date.now
  },
  
  // Optional time of day for pattern analysis
  timeOfDay: {
    type: String,
    required: false,
    enum: ['morning', 'afternoon', 'evening', 'night'],
    default: 'morning'
  },
  
  // Optional activity context
  activity: {
    type: String,
    required: false,
    enum: ['resting', 'walking', 'running', 'cycling', 'weight_training', 'yoga', 'other'],
    default: 'resting'
  },
  
  // Optional notes
  notes: {
    type: String,
    required: false,
    maxlength: [300, 'Notes cannot exceed 300 characters'],
    trim: true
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
heartRateLogSchema.index({ userId: 1, date: -1 });
heartRateLogSchema.index({ userId: 1, type: 1 });
heartRateLogSchema.index({ userId: 1, bpm: 1 });

// Update the updatedAt field before saving
heartRateLogSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Static method to get resting heart rate for a user
heartRateLogSchema.statics.getRestingHeartRate = async function(userId, date) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);
  
  const restingRate = await this.findOne({
    userId: userId,
    type: 'resting',
    date: {
      $gte: startOfDay,
      $lte: endOfDay
    }
  }).sort({ date: -1 });
  
  return restingRate;
};

// Static method to get daily heart rate statistics
heartRateLogSchema.statics.getDailyStats = async function(userId, date) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);
  
  const stats = await this.aggregate([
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
        avgBPM: { $avg: '$bpm' },
        minBPM: { $min: '$bpm' },
        maxBPM: { $max: '$bpm' },
        restingAvg: {
          $avg: {
            $cond: [{ $eq: ['$type', 'resting'] }, '$bpm', null]
          }
        },
        activeAvg: {
          $avg: {
            $cond: [{ $in: ['$type', ['active', 'peak', 'recovery']] }, '$bpm', null]
          }
        },
        measurementCount: { $sum: 1 }
      }
    }
  ]);
  
  return stats.length > 0 ? stats[0] : {
    avgBPM: 0,
    minBPM: 0,
    maxBPM: 0,
    restingAvg: 0,
    activeAvg: 0,
    measurementCount: 0
  };
};

// Static method to get weekly heart rate trends
heartRateLogSchema.statics.getWeeklyTrends = async function(userId, startDate) {
  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);
  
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
        avgBPM: { $avg: '$bpm' },
        restingAvg: {
          $avg: {
            $cond: [{ $eq: ['$type', 'resting'] }, '$bpm', null]
          }
        },
        maxBPM: { $max: '$bpm' },
        measurementCount: { $sum: 1 }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);
  
  return trends;
};

// Static method to get heart rate zone analysis
heartRateLogSchema.statics.getZoneAnalysis = async function(userId, startDate, endDate, maxHR = 220) {
  const zones = await this.aggregate([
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
        _id: {
          $switch: {
            branches: [
              { case: { $lt: ['$bpm', 0.5 * maxHR] }, then: 'very_light' },
              { case: { $lt: ['$bpm', 0.6 * maxHR] }, then: 'light' },
              { case: { $lt: ['$bpm', 0.7 * maxHR] }, then: 'moderate' },
              { case: { $lt: ['$bpm', 0.8 * maxHR] }, then: 'hard' },
              { case: { $lt: ['$bpm', 0.9 * maxHR] }, then: 'very_hard' },
              { case: { $gte: ['$bpm', 0.9 * maxHR] }, then: 'maximum' }
            ],
            default: 'unknown'
          }
        },
        count: { $sum: 1 },
        avgBPM: { $avg: '$bpm' },
        totalMinutes: { $sum: 1 } // Assuming each log represents 1 minute
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);
  
  return zones;
};

// Static method to get heart rate variability indicators
heartRateLogSchema.statics.getVariabilityAnalysis = async function(userId, days = 7) {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - days);
  
  const variability = await this.aggregate([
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
        avgBPM: { $avg: '$bpm' },
        minBPM: { $min: '$bpm' },
        maxBPM: { $max: '$bpm' },
        measurements: { $push: '$bpm' }
      }
    },
    {
      $addFields: {
        variability: {
          $subtract: ['$maxBPM', '$minBPM']
        },
        restingMeasurements: {
          $filter: {
            input: '$measurements',
            as: 'measurement',
            cond: { $lt: ['$$measurement', 100] } // Assuming < 100 BPM is resting
          }
        }
      }
    },
    {
      $addFields: {
        restingAvg: { $avg: '$restingMeasurements' }
      }
    }
  ]);
  
  return variability;
};

// Static method to get heart rate recovery analysis
heartRateLogSchema.statics.getRecoveryAnalysis = async function(userId, startDate, endDate) {
  const recovery = await this.aggregate([
    {
      $match: {
        userId: userId,
        date: {
          $gte: startDate,
          $lte: endDate
        },
        type: { $in: ['peak', 'recovery'] }
      }
    },
    {
      $sort: { date: 1 }
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
        measurements: { $push: { type: '$type', bpm: '$bpm', date: '$date' } }
      }
    }
  ]);
  
  return recovery;
};

// Static method to get heart health recommendations
heartRateLogSchema.statics.getHeartHealthRecommendations = async function(userId, days = 14) {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - days);
  
  const dailyStats = await this.getDailyStats(userId, endDate);
  const weeklyTrends = await this.getWeeklyTrends(userId, startDate);
  const variability = await this.getVariabilityAnalysis(userId, days);
  
  const recommendations = [];
  
  // Analyze resting heart rate
  if (dailyStats.restingAvg > 0 && dailyStats.restingAvg > 100) {
    recommendations.push({
      type: 'resting_hr',
      message: `High resting heart rate detected (${Math.round(dailyStats.restingAvg)} BPM). Consider stress management and regular exercise.`,
      priority: 'high'
    });
  } else if (dailyStats.restingAvg > 0 && dailyStats.restingAvg < 60) {
    recommendations.push({
      type: 'resting_hr',
      message: `Low resting heart rate detected (${Math.round(dailyStats.restingAvg)} BPM). This may indicate good fitness or require medical attention.`,
      priority: 'medium'
    });
  }
  
  // Analyze heart rate variability
  const avgVariability = variability.reduce((sum, day) => sum + day.variability, 0) / variability.length;
  if (avgVariability < 20) {
    recommendations.push({
      type: 'variability',
      message: 'Low heart rate variability detected. Consider improving sleep and reducing stress.',
      priority: 'medium'
    });
  }
  
  // Analyze trends
  if (weeklyTrends.length >= 2) {
    const recentAvg = weeklyTrends[weeklyTrends.length - 1].avgBPM;
    const previousAvg = weeklyTrends[weeklyTrends.length - 2].avgBPM;
    
    if (recentAvg > previousAvg + 10) {
      recommendations.push({
        type: 'trend',
        message: 'Increasing heart rate trend detected. Monitor for overtraining or stress.',
        priority: 'medium'
      });
    }
  }
  
  return {
    dailyStats,
    weeklyTrends,
    variability,
    recommendations
  };
};

module.exports = mongoose.model('HeartRateLog', heartRateLogSchema);