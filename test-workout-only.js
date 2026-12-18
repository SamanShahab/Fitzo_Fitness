const http = require('http');

function makeRequest(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk.toString();
      });
      res.on('end', () => {
        try {
          const response = JSON.parse(body);
          resolve({ status: res.statusCode, data: response });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (data) {
      req.write(data);
    }
    req.end();
  });
}

async function testWorkoutCreation() {
  console.log('=== Testing Workout Creation Only ===\n');

  // Use the token from our previous test
  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTk0N2Q5N2U5MzhjZTA4ZDkxODBhODkiLCJpYXQiOjE3NzEzMzkxNjAsImV4cCI6MTc3MzkzMTE2MH0.JyLpWFXVkG5rqJDjaqqS2F86m_wIKfd6f8NRL2U0drk';

  console.log('Using existing token:', token.substring(0, 20) + '...');

  // Create a workout with the token
  console.log('\nCreating workout...');
  const workoutOptions = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/workouts',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  };

  const workoutData = JSON.stringify({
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

  try {
    const workoutResponse = await makeRequest(workoutOptions, workoutData);
    console.log('Workout Response:', workoutResponse);

    if (workoutResponse.status === 201) {
      console.log('✓ Workout created successfully!');
      console.log('✓ Workout ID:', workoutResponse.data.data?._id);
    } else {
      console.log('✗ Failed to create workout');
      console.log('Error details:', workoutResponse.data);
    }
  } catch (error) {
    console.error('Error during workout creation:', error.message);
  }
}

testWorkoutCreation();