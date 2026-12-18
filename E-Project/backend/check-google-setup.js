import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

console.log('🔍 Checking Google OAuth Configuration...\n');

// Check if environment variables are set
const clientId = process.env.GOOGLE_CLIENT_ID;
const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

if (clientId === 'YOUR_GOOGLE_CLIENT_ID' || !clientId) {
  console.log('❌ GOOGLE_CLIENT_ID is not configured!');
  console.log('   Please set your actual Google Client ID in the .env file');
  console.log('   Get it from: https://console.cloud.google.com/\n');
} else {
  console.log('✅ GOOGLE_CLIENT_ID is configured');
}

if (clientSecret === 'YOUR_GOOGLE_CLIENT_SECRET' || !clientSecret) {
  console.log('❌ GOOGLE_CLIENT_SECRET is not configured!');
  console.log('   Please set your actual Google Client Secret in the .env file');
  console.log('   Get it from: https://console.cloud.google.com/\n');
} else {
  console.log('✅ GOOGLE_CLIENT_SECRET is configured');
}

if (clientId && clientSecret &&
    clientId !== 'YOUR_GOOGLE_CLIENT_ID' &&
    clientSecret !== 'YOUR_GOOGLE_CLIENT_SECRET') {
  console.log('🎉 Google OAuth is properly configured!');
  console.log('   You can now use Google Sign-In in your application.\n');
} else {
  console.log('⚠️  Google OAuth is NOT ready. Please follow the setup guide.\n');
}

console.log('📖 Setup Guide: Check GOOGLE_OAUTH_SETUP.md for detailed instructions');