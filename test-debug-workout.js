const http = require('http');

console.log('=== Debugging Workout Creation ===');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/workouts',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTk0N2Q5N2U5MzhjZTA4ZDkxODBhODkiLCJpYXQiOjE3NzEzMzkxNjAsImV4cCI6MTc3MzkzMTE2MH0.JyLpWFXVkG5rqJDjaqqS2F86m_wIKfd6f8NRL2U0drk'
  }
};

const data = JSON.stringify({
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

console.log('Request data:', data);

const req = http.request(options, (res) => {
  console.log('Status:', res.statusCode);
  console.log('Headers:', res.headers);
  
  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
  });
  
  res.on('end', () => {
    console.log('Response body:', body);
  });
});

req.on('error', (err) => {
  console.error('Error:', err.message);
});

req.write(data);
req.end();