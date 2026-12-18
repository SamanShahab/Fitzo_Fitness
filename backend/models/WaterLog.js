const mongoose = require('mongoose');

const waterLogSchema = new mongoose.Schema({
  // Reference to User
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Please add user ID'],
    index: true
  },
  
  // Water Intake Amount
  amount: {
    type: Number,
    required: [true, 'Please add water amount'],
    min: [0, 'Water amount cannot be negative'],
    max: [5000, 'Water amount cannot exceed 5000ml'],
    validate: {
      validator: function(value) {
        return value % 50 === 0; // Amount should be in multiples of 50ml for easier tracking
      },
      message: 'Water amount should be in multiples of 50ml'
    }
  },
  
  // Date of intake
  date: {
    type: Date,
    required: [true, 'Please add date'],
    default: Date.now
  },
  
  // Optional time of day for better tracking
  timeOfDay: {
    type: String,
    enum: ['morning', 'afternoon', 'evening', 'night'],
    default: 'morning'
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
waterLogSchema.index({ userId: 1, date: -1 });
waterLogSchema.index({ userId: 1, timeOfDay: 1 });

// Update the updatedAt field before saving
waterLogSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Static method to get daily water intake for a user
waterLogSchema.statics.getDailyTotal = async function(userId, date) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);
  
  const total = await this.aggregate([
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
        totalAmount: { $sum: '$amount' },
        logCount: { $sum: 1 }
      }
    }
  ]);
  
  return total.length > 0 ? total[0] : {
    totalAmount: 0,
    logCount: 0
  };
};

// Static method to get weekly water intake for a user
waterLogSchema.statics.getWeeklyTotal = async function(userId, startDate) {
  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);
  
  const totals = await this.aggregate([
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
        dailyTotal: { $sum: '$amount' },
        logCount: { $sum: 1 }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);
  
  return totals;
};

// Static method to get water intake distribution by time of day
waterLogSchema.statics.getTimeDistribution = async function(userId, startDate, endDate) {
  const distribution = await this.aggregate([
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
        _id: '$timeOfDay',
        totalAmount: { $sum: '$amount' },
        logCount: { $sum: 1 },
        avgAmount: { $avg: '$amount' }
      }
    },
    {
      $sort: { totalAmount: -1 }
    }
  ]);
  
  return distribution;
};

// Static method to get hydration streaks
waterLogSchema.statics.getHydrationStreaks = async function(userId, days = 7) {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - days);
  
  const dailyLogs = await this.aggregate([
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
        totalAmount: { $sum: '$amount' },
        logCount: { $sum: 1 }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);
  
  return dailyLogs;
};

// Static method to check if user met daily water target
waterLogSchema.statics.checkDailyTarget = async function(userId, date, target = 2000) {
  const dailyTotal = await this.getDailyTotal(userId, date);
  
  return {
    date: date,
    totalAmount: dailyTotal.totalAmount,
    logCount: dailyTotal.logCount,
    target: target,
    metTarget: dailyTotal.totalAmount >= target,
    percentage: Math.round((dailyTotal.totalAmount / target) * 100)
  };
};

module.exports = mongoose.model('WaterLog', waterLogSchema);