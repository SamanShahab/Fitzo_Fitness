// Test admin login
async function testAdminLogin() {
  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@admin.com',
        password: '12345678'
      })
    });
    
    const data = await response.json();
    console.log('Login Response:', data);
    
    if (data.success) {
      console.log('\n✅ Login Successful!');
      console.log('Token:', data.token);
      console.log('User:', data.user);
      console.log('\nSet these in localStorage:');
      console.log(`localStorage.setItem('accessToken', '${data.token}');`);
      console.log(`localStorage.setItem('currentUser', '${JSON.stringify(data.user)}');`);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

testAdminLogin();
