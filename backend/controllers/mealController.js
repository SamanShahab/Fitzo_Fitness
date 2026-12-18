const Meal = require('../models/Meal');
const Profile = require('../models/Profile');

// @desc    Create a new meal
// @route   POST /api/meals
// @access  Private
exports.createMeal = async (req, res) => {
  try {
    const {
      mealType,
      name,
      calories,
      protein,
      carbs,
      fats,
      fiber,
      sugar,
      sodium,
      ingredients,
      portionSize,
      mealTime,
      date,
      notes
    } = req.body;

    const meal = await Meal.create({
      userId: req.user.id,
      mealType,
      name,
      calories,
      protein,
      carbs,
      fats,
      fiber,
      sugar,
      sodium,
      ingredients,
      portionSize,
      mealTime,
      date,
      notes
    });

    res.status(201).json({
      success: true,
      data: meal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get all meals for user
// @route   GET /api/meals
// @access  Private
exports.getMeals = async (req, res) => {
  try {
    const { startDate, endDate, mealType, sortBy = 'date', sortOrder = 'desc' } = req.query;
    
    let query = { userId: req.user.id };
    
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    if (mealType) {
      query.mealType = mealType;
    }

    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const meals = await Meal.find(query)
      .sort(sort)
      .populate('userId', 'name');

    res.json({
      success: true,
      count: meals.length,
      data: meals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get meal by ID
// @route   GET /api/meals/:id
// @access  Private
exports.getMealById = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);

    if (!meal) {
      return res.status(404).json({
        success: false,
        error: 'Meal not found'
      });
    }

    // Check if user owns this meal
    if (meal.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to access this meal'
      });
    }

    res.json({
      success: true,
      data: meal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Update meal
// @route   PUT /api/meals/:id
// @access  Private
exports.updateMeal = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);

    if (!meal) {
      return res.status(404).json({
        success: false,
        error: 'Meal not found'
      });
    }

    // Check if user owns this meal
    if (meal.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to update this meal'
      });
    }

    const updatedMeal = await Meal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: updatedMeal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Delete meal
// @route   DELETE /api/meals/:id
// @access  Private
exports.deleteMeal = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);

    if (!meal) {
      return res.status(404).json({
        success: false,
        error: 'Meal not found'
      });
    }

    // Check if user owns this meal
    if (meal.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to delete this meal'
      });
    }

    await Meal.findByIdAndDelete(req.params.id);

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

// @desc    Get meals by date
// @route   GET /api/meals/today/:userId
// @access  Private
exports.getMealsByDate = async (req, res) => {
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

    const meals = await Meal.find({
      userId,
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    }).sort({ mealTime: 1 });

    // Calculate daily totals
    const dailyTotals = meals.reduce((acc, meal) => {
      acc.calories += meal.calories;
      acc.protein += meal.protein;
      acc.carbs += meal.carbs;
      acc.fats += meal.fats;
      acc.fiber += meal.fiber;
      acc.sugar += meal.sugar;
      acc.sodium += meal.sodium;
      return acc;
    }, {
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
      fiber: 0,
      sugar: 0,
      sodium: 0
    });

    res.json({
      success: true,
      date,
      meals,
      dailyTotals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get meals by type
// @route   GET /api/meals/type/:type
// @access  Private
exports.getMealsByType = async (req, res) => {
  try {
    const { type } = req.params;
    const { startDate, endDate } = req.query;

    let query = {
      userId: req.user.id,
      mealType: type
    };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const meals = await Meal.find(query).sort({ date: -1, mealTime: 1 });

    res.json({
      success: true,
      mealType: type,
      count: meals.length,
      data: meals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get meals summary
// @route   GET /api/meals/summary
// @access  Private
exports.getMealsSummary = async (req, res) => {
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

    const meals = await Meal.find(query).sort({ date: -1 });

    // Group by date
    const dailySummary = meals.reduce((acc, meal) => {
      const dateKey = meal.date.toISOString().split('T')[0];
      
      if (!acc[dateKey]) {
        acc[dateKey] = {
          date: dateKey,
          meals: [],
          totalCalories: 0,
          totalProtein: 0,
          totalCarbs: 0,
          totalFats: 0
        };
      }

      acc[dateKey].meals.push({
        mealType: meal.mealType,
        name: meal.name,
        calories: meal.calories,
        protein: meal.protein,
        carbs: meal.carbs,
        fats: meal.fats
      });

      acc[dateKey].totalCalories += meal.calories;
      acc[dateKey].totalProtein += meal.protein;
      acc[dateKey].totalCarbs += meal.carbs;
      acc[dateKey].totalFats += meal.fats;

      return acc;
    }, {});

    const summaryArray = Object.values(dailySummary).sort((a, b) => b.date.localeCompare(a.date));

    // Calculate overall averages
    const totalDays = summaryArray.length;
    const avgCalories = summaryArray.reduce((sum, day) => sum + day.totalCalories, 0) / totalDays;
    const avgProtein = summaryArray.reduce((sum, day) => sum + day.totalProtein, 0) / totalDays;
    const avgCarbs = summaryArray.reduce((sum, day) => sum + day.totalCarbs, 0) / totalDays;
    const avgFats = summaryArray.reduce((sum, day) => sum + day.totalFats, 0) / totalDays;

    res.json({
      success: true,
      summary: summaryArray,
      averages: {
        avgCalories: Math.round(avgCalories),
        avgProtein: Math.round(avgProtein),
        avgCarbs: Math.round(avgCarbs),
        avgFats: Math.round(avgFats)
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

// @desc    Get meals analytics
// @route   GET /api/meals/analytics
// @access  Private
exports.getMealsAnalytics = async (req, res) => {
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

    const meals = await Meal.find(query).sort({ date: 1 });

    // Get user's daily calorie goal
    const profile = await Profile.findOne({ user: req.user.id });
    const dailyCalorieGoal = profile ? profile.dailyCalories : 2000;

    // Calculate analytics
    const analytics = {
      totalMeals: meals.length,
      avgCaloriesPerMeal: 0,
      avgProteinPerMeal: 0,
      avgCarbsPerMeal: 0,
      avgFatsPerMeal: 0,
      mealDistribution: {},
      calorieTrend: [],
      macroDistribution: { protein: 0, carbs: 0, fats: 0 },
      topFoods: [],
      eatingWindow: null
    };

    if (meals.length > 0) {
      // Calculate averages
      const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
      const totalProtein = meals.reduce((sum, meal) => sum + meal.protein, 0);
      const totalCarbs = meals.reduce((sum, meal) => sum + meal.carbs, 0);
      const totalFats = meals.reduce((sum, meal) => sum + meal.fats, 0);

      analytics.avgCaloriesPerMeal = Math.round(totalCalories / meals.length);
      analytics.avgProteinPerMeal = Math.round(totalProtein / meals.length);
      analytics.avgCarbsPerMeal = Math.round(totalCarbs / meals.length);
      analytics.avgFatsPerMeal = Math.round(totalFats / meals.length);

      // Meal distribution by type
      meals.forEach(meal => {
        analytics.mealDistribution[meal.mealType] = (analytics.mealDistribution[meal.mealType] || 0) + 1;
      });

      // Calorie trend (daily)
      const dailyCalories = meals.reduce((acc, meal) => {
        const dateKey = meal.date.toISOString().split('T')[0];
        acc[dateKey] = (acc[dateKey] || 0) + meal.calories;
        return acc;
      }, {});

      analytics.calorieTrend = Object.entries(dailyCalories).map(([date, calories]) => ({
        date,
        calories,
        goal: dailyCalorieGoal,
        difference: calories - dailyCalorieGoal
      }));

      // Macro distribution
      const totalMacros = totalProtein + totalCarbs + totalFats;
      if (totalMacros > 0) {
        analytics.macroDistribution.protein = Math.round((totalProtein * 4 / totalCalories) * 100);
        analytics.macroDistribution.carbs = Math.round((totalCarbs * 4 / totalCalories) * 100);
        analytics.macroDistribution.fats = Math.round((totalFats * 9 / totalCalories) * 100);
      }

      // Top foods (by frequency)
      const foodFrequency = {};
      meals.forEach(meal => {
        foodFrequency[meal.name] = (foodFrequency[meal.name] || 0) + 1;
      });
      
      analytics.topFoods = Object.entries(foodFrequency)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([name, count]) => ({ name, count }));

      // Eating window
      const mealTimes = meals.map(meal => meal.mealTime).sort();
      if (mealTimes.length > 1) {
        analytics.eatingWindow = {
          firstMeal: mealTimes[0],
          lastMeal: mealTimes[mealTimes.length - 1],
          windowHours: this.calculateEatingWindow(mealTimes[0], mealTimes[mealTimes.length - 1])
        };
      }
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

// Helper function to calculate eating window
function calculateEatingWindow(firstMeal, lastMeal) {
  const first = new Date(`2000-01-01T${firstMeal}:00`);
  const last = new Date(`2000-01-01T${lastMeal}:00`);
  const diffMs = last - first;
  return Math.round(diffMs / (1000 * 60 * 60) * 100) / 100;
}