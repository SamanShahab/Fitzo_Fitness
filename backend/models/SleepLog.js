const mongoose = require('mongoose');

const sleepLogSchema = new mongoose.Schema({
  // Reference to User
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Please add user ID'],
    index: true
  },
  
  // Sleep Duration
  hours: {
    type: Number,
    required: [true, 'Please add sleep hours'],
    min: [0, 'Sleep hours cannot be negative'],
    max: [16, 'Sleep hours cannot exceed 16'],
    validate: {
      validator: function(value) {
        return value % 0.5 === 0; // Allow half-hour increments for better tracking
      },
      message: 'Sleep hours should be in 0.5 hour increments'
    }
  },
  
  // Sleep Quality Rating (1-10 scale)
  quality: {
    type: Number,
    required: false,
    min: [1, 'Sleep quality must be at least 1'],
    max: [10, 'Sleep quality cannot exceed 10']
  },
  
  // Sleep Date (night of sleep)
  date: {
    type: Date,
    required: [true, 'Please add sleep date'],
    default: Date.now
  },
  
  // Optional sleep timing details
  sleepTime: {
    type: String,
    required: false,
    validate: {
      validator: function(value) {
        // Basic time format validation (HH:MM)
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(value);
      },
      message: 'Sleep time must be in HH:MM format'
    }
  },
  
  wakeTime: {
    type: String,
    required: false,
    validate: {
      validator: function(value) {
        // Basic time format validation (HH:MM)
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(value);
      },
      message: 'Wake time must be in HH:MM format'
    }
  },
  
  // Sleep notes or comments
  notes: {
    type: String,
    required: false,
    maxlength: [500, 'Notes cannot exceed 500 characters'],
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
sleepLogSchema.index({ userId: 1, date: -1 });
sleepLogSchema.index({ userId: 1, quality: 1 });

// Update the updatedAt field before saving
sleepLogSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Static method to get daily sleep for a user
sleepLogSchema.statics.getDailySleep = async function(userId, date) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);
  
  const sleepData = await this.findOne({
    userId: userId,
    date: {
      $gte: startOfDay,
      $lte: endOfDay
    }
  }).sort({ date: -1 });
  
  return sleepData;
};

// Static method to get weekly sleep average for a user
sleepLogSchema.statics.getWeeklyAverage = async function(userId, startDate) {
  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);
  
  const averages = await this.aggregate([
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
        _id: null,
        avgHours: { $avg: '$hours' },
        avgQuality: { $avg: '$quality' },
        totalNights: { $sum: 1 },
        totalHours: { $sum: '$hours' }
      }
    }
  ]);
  
  return averages.length > 0 ? averages[0] : {
    avgHours: 0,
    avgQuality: 0,
    totalNights: 0,
    totalHours: 0
  };
};

// Static method to get sleep pattern analysis
sleepLogSchema.statics.getSleepPattern = async function(userId, startDate, endDate) {
  const pattern = await this.aggregate([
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
        hours: { $first: '$hours' },
        quality: { $first: '$quality' },
        sleepTime: { $first: '$sleepTime' },
        wakeTime: { $first: '$wakeTime' }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);
  
  return pattern;
};

// Static method to get sleep quality distribution
sleepLogSchema.statics.getQualityDistribution = async function(userId, startDate, endDate) {
  const distribution = await this.aggregate([
    {
      $match: {
        userId: userId,
        date: {
          $gte: startDate,
          $lte: endDate
        },
        quality: { $exists: true }
      }
    },
    {
      $group: {
        _id: '$quality',
        count: { $sum: 1 },
        avgHours: { $avg: '$hours' }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);
  
  return distribution;
};

// Static method to check sleep consistency
sleepLogSchema.statics.getSleepConsistency = async function(userId, days = 7) {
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
        _id: null,
        avgHours: { $avg: '$hours' },
        minHours: { $min: '$hours' },
        maxHours: { $max: '$hours' },
        stdDevHours: { $stdDevPop: '$hours' },
        totalNights: { $sum: 1 },
        goodSleepNights: {
          $sum: {
            $cond: [{ $gte: ['$hours', 7] }, 1, 0]
          }
        },
        poorSleepNights: {
          $sum: {
            $cond: [{ $lt: ['$hours', 6] }, 1, 0]
          }
        }
      }
    }
  ]);
  
  return consistency.length > 0 ? consistency[0] : {
    avgHours: 0,
    minHours: 0,
    maxHours: 0,
    stdDevHours: 0,
    totalNights: 0,
    goodSleepNights: 0,
    poorSleepNights: 0
  };
};

// Static method to get sleep recommendations based on patterns
sleepLogSchema.statics.getSleepRecommendations = async function(userId, days = 14) {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - days);
  
  const consistency = await this.getSleepConsistency(userId, days);
  const weeklyAvg = await this.getWeeklyAverage(userId, startDate);
  
  const recommendations = [];
  
  if (consistency.avgHours < 7) {
    recommendations.push({
      type: 'duration',
      message: `Average sleep duration is ${consistency.avgHours.toFixed(1)} hours. Aim for 7-9 hours per night.`,
      priority: 'high'
    });
  }
  
  if (consistency.stdDevHours > 1.5) {
    recommendations.push({
      type: 'consistency',
      message: 'Sleep duration varies significantly. Try to maintain consistent sleep hours.',
      priority: 'medium'
    });
  }
  
  if (weeklyAvg.avgQuality && weeklyAvg.avgQuality < 6) {
    recommendations.push({
      type: 'quality',
      message: `Average sleep quality is ${weeklyAvg.avgQuality.toFixed(1)}/10. Consider improving sleep environment.`,
      priority: 'medium'
    });
  }
  
  if (consistency.poorSleepNights > 3) {
    recommendations.push({
      type: 'frequency',
      message: `${consistency.poorSleepNights} nights with less than 6 hours. Monitor sleep patterns closely.`,
      priority: 'high'
    });
  }
  
  return {
    consistency,
    weeklyAvg,
    recommendations
  };
};

module.exports = mongoose.model('SleepLog', sleepLogSchema);