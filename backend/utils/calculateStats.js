const calculateBMI = (weight, height) => {
  const heightInMeters = height / 100;
  return (weight / (heightInMeters * heightInMeters)).toFixed(1);
};

const getBMICategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi >= 18.5 && bmi < 25) return 'Normal';
  if (bmi >= 25 && bmi < 30) return 'Overweight';
  return 'Obese';
};

const calculateDailyCalories = (gender, age, height, weight, activityLevel, goal) => {
  // Harris-Benedict Equation for BMR
  let bmr;
  
  if (gender === 'Male') {
    bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
  } else {
    bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
  }

  // Activity multiplier
  let activityMultiplier;
  switch(activityLevel) {
    case 'Beginner': activityMultiplier = 1.2; break;
    case 'Intermediate': activityMultiplier = 1.55; break;
    case 'Advanced': activityMultiplier = 1.9; break;
    default: activityMultiplier = 1.2;
  }

  let calories = bmr * activityMultiplier;

  // Adjust based on goal
  switch(goal) {
    case 'Weight Loss': calories -= 500; break;
    case 'Muscle Gain': calories += 500; break;
    // For Fitness, maintain same calories
  }

  return Math.round(calories);
};

const calculateProgress = (currentWeight, targetWeight) => {
  if (!targetWeight) return null;
  
  const progress = ((currentWeight - targetWeight) / Math.abs(currentWeight - targetWeight + 0.001)) * 100;
  return Math.min(Math.max(progress, 0), 100);
};

module.exports = {
  calculateBMI,
  getBMICategory,
  calculateDailyCalories,
  calculateProgress
};