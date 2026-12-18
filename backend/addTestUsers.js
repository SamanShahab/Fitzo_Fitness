const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  createdAt: { type: Date, default: Date.now }
});

const profileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  email: String,
  gender: String,
  weight: Number,
  fitnessGoal: String
});

const User = mongoose.model('User', userSchema);
const Profile = mongoose.model('Profile', profileSchema);

async function addTestUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Create test users
    const testUsers = [
      { name: 'John Doe', email: 'john@test.com', password: '123456', role: 'user', gender: 'male', weight: 75, goal: 'Weight Loss' },
      { name: 'Jane Smith', email: 'jane@test.com', password: '123456', role: 'user', gender: 'female', weight: 60, goal: 'Muscle Gain' },
      { name: 'Mike Johnson', email: 'mike@test.com', password: '123456', role: 'user', gender: 'male', weight: 80, goal: 'Fitness' }
    ];

    for (const userData of testUsers) {
      // Check if user exists
      const existingUser = await User.findOne({ email: userData.email });
      if (existingUser) {
        console.log(`User ${userData.email} already exists`);
        continue;
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      // Create user
      const user = await User.create({
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
        role: userData.role
      });

      // Create profile
      await Profile.create({
        user: user._id,
        name: userData.name,
        email: userData.email,
        gender: userData.gender,
        weight: userData.weight,
        fitnessGoal: userData.goal
      });

      console.log(`✅ Created user: ${userData.name}`);
    }

    console.log('\n✅ All test users created!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addTestUsers();
