const axios = require('axios');

async function testWorkoutAPI() {
  try {
    console.log('Testing workout API...');
    
    // Test without auth (should fail with auth error)
    const response1 = await axios.post('http://localhost:5000/api/workouts', {
      name: 'Test Workout',
      goal: 'Weight Loss',
      exercises: [{
        name: 'Test Exercise',
        sets: 3,
        reps: 10,
        rest: 60,
        caloriesPerSet: 5
      }],
      totalDuration: 30,
      totalCalories: 150
    });
    
    console.log('Response:', response1.data);
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

testWorkoutAPI();