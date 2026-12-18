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

async function testFullWorkflow() {
  console.log('=== Testing Full Workout Workflow ===\n');

  // 1. Register a test user
  console.log('1. Registering test user...');
  const registerOptions = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/register',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const registerData = JSON.stringify({
    name: 'Test User',
    email: 'test@example.com',
    password: 'testpassword123'
  });

  try {
    const registerResponse = await makeRequest(registerOptions, registerData);
    console.log('Register Response:', registerResponse);

    if (registerResponse.status === 201 && registerResponse.data.token) {
      const token = registerResponse.data.token;
      console.log('✓ User registered successfully');
      console.log('✓ Token received:', token.substring(0, 20) + '...');

      // 2. Create a workout with the token
      console.log('\n2. Creating workout...');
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

      const workoutResponse = await makeRequest(workoutOptions, workoutData);
      console.log('Workout Response:', workoutResponse);

      if (workoutResponse.status === 201) {
        console.log('✓ Workout created successfully!');
        console.log('✓ Workout ID:', workoutResponse.data.data?._id);
      } else {
        console.log('✗ Failed to create workout');
      }

      // 3. Get workouts
      console.log('\n3. Getting workouts...');
      const getWorkoutsOptions = {
        hostname: 'localhost',
        port: 5000,
        path: '/api/workouts',
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      };

      const getWorkoutsResponse = await makeRequest(getWorkoutsOptions);
      console.log('Get Workouts Response:', getWorkoutsResponse);

      if (getWorkoutsResponse.status === 200) {
        console.log('✓ Workouts retrieved successfully');
        console.log('✓ Number of workouts:', getWorkoutsResponse.data.data?.length || 0);
      }
    } else {
      console.log('✗ Failed to register user');
      console.log('Error:', registerResponse.data);
    }
  } catch (error) {
    console.error('Error during test:', error.message);
  }
}

testFullWorkflow();