const mongoose = require('mongoose');
require('dotenv').config();

const User = mongoose.model('User', new mongoose.Schema({
  name: String,
  email: String,
  role: String,
  createdAt: Date
}));

const Profile = mongoose.model('Profile', new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  name: String,
  email: String,
  gender: String,
  weight: Number,
  fitnessGoal: String
}));

async function checkUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const users = await User.find();
    const profiles = await Profile.find();

    console.log(`Total Users: ${users.length}`);
    console.log(`Total Profiles: ${profiles.length}\n`);

    console.log('Users in database:');
    users.forEach((user, i) => {
      console.log(`${i + 1}. ${user.name} (${user.email}) - Role: ${user.role}`);
    });

    console.log('\nProfiles in database:');
    profiles.forEach((profile, i) => {
      console.log(`${i + 1}. ${profile.name} - Goal: ${profile.fitnessGoal || 'N/A'}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkUsers();
