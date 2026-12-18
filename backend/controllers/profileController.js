const Profile = require('../models/Profile');
const User = require('../models/User');
const { 
  calculateBMI, 
  getBMICategory, 
  calculateDailyCalories,
  calculateProgress 
} = require('../utils/calculateStats');

// @desc    Get user profile
// @route   GET /api/profile/me
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    res.json({
      success: true,
      data: profile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get user profile by ID (Admin)
// @route   GET /api/profile/:id
// @access  Private
exports.getProfileById = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    res.json({
      success: true,
      data: profile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Update user profile by ID (Admin)
// @route   PUT /api/profile/:id
// @access  Private
exports.updateProfileById = async (req, res) => {
  try {
    const profile = await Profile.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    // Recalculate stats if needed
    if (req.body.weight || req.body.height || req.body.age || 
        req.body.gender || req.body.goal || req.body.activityLevel) {
      
      const bmi = calculateBMI(profile.weight, profile.height);
      const bmiCategory = getBMICategory(bmi);
      const dailyCalories = calculateDailyCalories(
        profile.gender,
        profile.age,
        profile.height,
        profile.weight,
        profile.activityLevel,
        profile.goal
      );

      profile.bmi = bmi;
      profile.bmiCategory = bmiCategory;
      profile.dailyCalories = dailyCalories;
      await profile.save();
    }

    res.json({
      success: true,
      data: profile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Create or update profile
// @route   POST /api/profiles
// @access  Private
exports.createOrUpdateProfile = async (req, res) => {
  try {
    const {
      name,
      email,
      fitnessGoal,
      gender,
      age,
      height,
      weight,
      goal,
      activityLevel,
      targetWeight,
      weeklyGoal,
      image
    } = req.body;

    // Check if profile exists
    let profile = await Profile.findOne({ user: req.user.id });

    if (profile) {
      // Get user email if not provided
      if (!email) {
        const user = await User.findById(req.user.id);
        email = user?.email;
      }
      // Update profile
      profile = await Profile.findOneAndUpdate(
        { user: req.user.id },
        {
          $set: {
            name: name || profile.name,
            email: email || profile.email,
            fitnessGoal: fitnessGoal || profile.fitnessGoal,
            gender: gender || profile.gender,
            age: age || profile.age,
            height: height || profile.height,
            weight: weight || profile.weight,
            goal: goal || profile.goal,
            activityLevel: activityLevel || profile.activityLevel,
            targetWeight: targetWeight !== undefined ? targetWeight : profile.targetWeight,
            weeklyGoal: weeklyGoal || profile.weeklyGoal,
            image: image || profile.image
          }
        },
        { new: true, runValidators: true }
      );
    } else {
      // Get user email if not provided
      if (!email) {
        const user = await User.findById(req.user.id);
        email = user?.email;
      }
      // Create new profile
      profile = await Profile.create({
        user: req.user.id,
        name,
        email,
        fitnessGoal,
        gender,
        age,
        height,
        weight,
        goal,
        activityLevel,
        targetWeight,
        weeklyGoal,
        image
      });
    }

    // Calculate updated stats
    const bmi = calculateBMI(profile.weight, profile.height);
    const bmiCategory = getBMICategory(bmi);
    const dailyCalories = calculateDailyCalories(
      profile.gender,
      profile.age,
      profile.height,
      profile.weight,
      profile.activityLevel,
      profile.goal
    );

    // Update profile with calculated stats
    profile.bmi = bmi;
    profile.bmiCategory = bmiCategory;
    profile.dailyCalories = dailyCalories;
    await profile.save();

    res.json({
      success: true,
      data: profile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Update profile field
// @route   PATCH /api/profiles
// @access  Private
exports.updateProfileField = async (req, res) => {
  try {
    const updates = req.body;
    
    const profile = await Profile.findOneAndUpdate(
      { user: req.user.id },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    // Recalculate stats if weight, height, age, gender, goal, or activity level changed
    if (updates.weight || updates.height || updates.age || 
        updates.gender || updates.goal || updates.activityLevel) {
      
      const bmi = calculateBMI(profile.weight, profile.height);
      const bmiCategory = getBMICategory(bmi);
      const dailyCalories = calculateDailyCalories(
        profile.gender,
        profile.age,
        profile.height,
        profile.weight,
        profile.activityLevel,
        profile.goal
      );

      profile.bmi = bmi;
      profile.bmiCategory = bmiCategory;
      profile.dailyCalories = dailyCalories;
      await profile.save();
    }

    res.json({
      success: true,
      data: profile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Upload profile image
// @route   POST /api/profiles/upload-image
// @access  Private
exports.uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'Please upload a file'
      });
    }

    const profile = await Profile.findOne({ user: req.user.id });

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    // For Cloudinary
    if (req.file.path) {
      profile.profileImage = {
        url: req.file.path,
        public_id: req.file.filename
      };
    } 
    // For local storage
    else if (req.file.filename) {
      profile.profileImage = {
        url: `/uploads/${req.file.filename}`,
        public_id: req.file.filename
      };
    }

    await profile.save();

    res.json({
      success: true,
      data: {
        profileImage: profile.profileImage
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get profile stats
// @route   GET /api/profile/stats
// @access  Private
exports.getProfileStats = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });

    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    const stats = {
      bmi: profile.bmi,
      bmiCategory: profile.bmiCategory,
      dailyCalories: profile.dailyCalories,
      progressToGoal: profile.targetWeight ? 
        calculateProgress(profile.weight, profile.targetWeight) : null
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get dashboard data
// @route   GET /api/profile/dashboard
// @access  Private
exports.getDashboardData = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    const dashboardData = {
      profile: {
        name: profile.name,
        age: profile.age,
        gender: profile.gender,
        goal: profile.goal,
        profileImage: profile.profileImage
      },
      metrics: {
        currentWeight: profile.weight,
        targetWeight: profile.targetWeight,
        height: profile.height,
        bmi: profile.bmi,
        bmiCategory: profile.bmiCategory
      },
      goals: {
        weeklyGoal: profile.weeklyGoal,
        activityLevel: profile.activityLevel,
        fitnessGoal: profile.fitnessGoal
      },
      progress: {
        progressToGoal: profile.targetWeight ? 
          calculateProgress(profile.weight, profile.targetWeight) : 0,
        weightDifference: profile.targetWeight ? 
          profile.weight - profile.targetWeight : 0
      }
    };

    res.json({
      success: true,
      data: dashboardData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};