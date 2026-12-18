const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  
  // Basic Profile Information
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    lowercase: true
  },
  
  // Physical Measurements
  age: {
    type: Number,
    required: false,
    min: [13, 'Age must be at least 13'],
    max: [100, 'Age must not exceed 100']
  },
  gender: {
    type: String,
    required: false,
    enum: ['male', 'female', 'other']
  },
  weight: {
    type: Number,
    required: false,
    min: [30, 'Weight must be at least 30 kg'],
    max: [300, 'Weight must not exceed 300 kg']
  },
  height: {
    type: Number,
    required: false,
    min: [100, 'Height must be at least 100 cm'],
    max: [250, 'Height must not exceed 250 cm']
  },
  bmi: {
    type: Number,
    required: false
  },
  
  // Fitness Goals
  fitnessGoal: {
    type: String,
    required: false,
    enum: ['weight_loss', 'muscle_gain', 'maintenance', 'endurance', 'flexibility']
  },
  
  // Body Measurements
  waist: {
    type: Number,
    required: false,
    min: [50, 'Waist measurement must be at least 50 cm'],
    max: [200, 'Waist measurement must not exceed 200 cm']
  },
  hips: {
    type: Number,
    required: false,
    min: [50, 'Hip measurement must be at least 50 cm'],
    max: [200, 'Hip measurement must not exceed 200 cm']
  },
  shoulder: {
    type: Number,
    required: false,
    min: [70, 'Shoulder measurement must be at least 70 cm'],
    max: [200, 'Shoulder measurement must not exceed 200 cm']
  },
  chest: {
    type: Number,
    required: false,
    min: [70, 'Chest measurement must be at least 70 cm'],
    max: [200, 'Chest measurement must not exceed 200 cm']
  },
  arms: {
    type: Number,
    required: false,
    min: [20, 'Arm measurement must be at least 20 cm'],
    max: [80, 'Arm measurement must not exceed 80 cm']
  },
  thighs: {
    type: Number,
    required: false,
    min: [30, 'Thigh measurement must be at least 30 cm'],
    max: [150, 'Thigh measurement must not exceed 150 cm']
  },
  whRatio: {
    type: Number,
    required: false
  },
  
  // Nutrition Information
  dietType: {
    type: String,
    required: false,
    enum: ['omnivore', 'vegetarian', 'vegan', 'pescatarian', 'keto', 'paleo', 'gluten_free', 'dairy_free']
  },
  mealsPerDay: {
    type: Number,
    required: false,
    min: [1, 'Meals per day must be at least 1'],
    max: [8, 'Meals per day must not exceed 8']
  },
  allergies: {
    type: String,
    required: false,
    trim: true
  },
  restrictions: {
    type: String,
    required: false,
    trim: true
  },
  
  
  // Profile Image
  image: {
    type: String,
    required: false
  },
  
  // Legacy Fields (for backward compatibility)
  goal: {
    type: String,
    enum: ['Weight Loss', 'Muscle Gain', 'Fitness'],
    default: 'Fitness'
  },
  activityLevel: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Intermediate'
  },
  targetWeight: {
    type: Number,
    min: 30,
    max: 300
  },
  weeklyGoal: {
    type: String,
    enum: [
      'Lose 0.25 kg/week',
      'Lose 0.5 kg/week', 
      'Gain 0.25 kg/week',
      'Gain 0.5 kg/week',
      'Maintain weight'
    ]
  },
  profileImage: {
    url: String,
    public_id: String
  },
  bmiCategory: {
    type: String,
    default: 'Normal'
  },
  dailyCalories: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate and save BMI before saving
ProfileSchema.pre('save', function() {
  if (this.height && this.weight) {
    const heightInMeters = this.height / 100;
    this.bmi = (this.weight / (heightInMeters * heightInMeters)).toFixed(1);
    
    // Categorize BMI
    if (this.bmi < 18.5) {
      this.bmiCategory = 'Underweight';
    } else if (this.bmi >= 18.5 && this.bmi < 25) {
      this.bmiCategory = 'Normal';
    } else if (this.bmi >= 25 && this.bmi < 30) {
      this.bmiCategory = 'Overweight';
    } else {
      this.bmiCategory = 'Obese';
    }
  }
  this.updatedAt = Date.now();
});

const Profile = mongoose.models.Profile || mongoose.model("Profile", ProfileSchema);

module.exports = Profile;
