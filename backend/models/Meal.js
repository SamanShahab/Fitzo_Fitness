const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
  // Reference to User
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Please add user ID'],
    index: true
  },
  
  // Meal Information
  name: {
    type: String,
    required: [true, 'Please add meal name'],
    trim: true,
    maxlength: [100, 'Meal name cannot exceed 100 characters']
  },
  
  // Nutritional Information
  calories: {
    type: Number,
    required: [true, 'Please add calories'],
    min: [0, 'Calories cannot be negative'],
    max: [5000, 'Calories cannot exceed 5000']
  },
  protein: {
    type: Number,
    required: [true, 'Please add protein'],
    min: [0, 'Protein cannot be negative'],
    max: [300, 'Protein cannot exceed 300g']
  },
  carbs: {
    type: Number,
    required: [true, 'Please add carbs'],
    min: [0, 'Carbs cannot be negative'],
    max: [500, 'Carbs cannot exceed 500g']
  },
  fats: {
    type: Number,
    required: [true, 'Please add fats'],
    min: [0, 'Fats cannot be negative'],
    max: [150, 'Fats cannot exceed 150g']
  },
  
  // Meal Timing
  date: {
    type: Date,
    required: [true, 'Please add date'],
    default: Date.now
  },
  time: {
    type: String,
    required: [true, 'Please add meal time'],
    enum: ['breakfast', 'lunch', 'dinner', 'snack', 'dessert'],
    default: 'snack'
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
mealSchema.index({ userId: 1, date: -1 });
mealSchema.index({ userId: 1, time: 1 });

// Update the updatedAt field before saving
mealSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Static method to get daily totals for a user
mealSchema.statics.getDailyTotals = async function(userId, date) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);
  
  const totals = await this.aggregate([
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
        totalCalories: { $sum: '$calories' },
        totalProtein: { $sum: '$protein' },
        totalCarbs: { $sum: '$carbs' },
        totalFats: { $sum: '$fats' },
        mealCount: { $sum: 1 }
      }
    }
  ]);
  
  return totals.length > 0 ? totals[0] : {
    totalCalories: 0,
    totalProtein: 0,
    totalCarbs: 0,
    totalFats: 0,
    mealCount: 0
  };
};

// Static method to get weekly totals for a user
mealSchema.statics.getWeeklyTotals = async function(userId, startDate) {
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
        totalCalories: { $sum: '$calories' },
        totalProtein: { $sum: '$protein' },
        totalCarbs: { $sum: '$carbs' },
        totalFats: { $sum: '$fats' },
        mealCount: { $sum: 1 }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);
  
  return totals;
};

// Static method to get meal distribution by time for a user
mealSchema.statics.getMealDistribution = async function(userId, startDate, endDate) {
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
        _id: '$time',
        mealCount: { $sum: 1 },
        avgCalories: { $avg: '$calories' },
        totalCalories: { $sum: '$calories' }
      }
    },
    {
      $sort: { mealCount: -1 }
    }
  ]);
  
  return distribution;
};

module.exports = mongoose.model('Meal', mealSchema);