const mongoose = require('mongoose');
require('dotenv').config();

const workoutSchema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  name: String,
  type: String,
  difficulty: String,
  duration: Number,
  calories: Number,
  description: String,
  exercises: Array,
  createdAt: { type: Date, default: Date.now }
});

const WorkoutNew = mongoose.model('WorkoutNew', workoutSchema);

async function addSampleWorkouts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const User = mongoose.model('User', new mongoose.Schema({ email: String }));
    const admin = await User.findOne({ email: 'admin@admin.com' });
    
    if (!admin) {
      console.log('❌ Admin user not found');
      process.exit(1);
    }

    const workouts = [
      {
        user: admin._id,
        name: 'Full Body Strength',
        type: 'strength',
        difficulty: 'intermediate',
        duration: 60,
        calories: 450,
        description: 'Complete full body strength training workout',
        exercises: []
      },
      {
        user: admin._id,
        name: 'HIIT Cardio Blast',
        type: 'hiit',
        difficulty: 'advanced',
        duration: 30,
        calories: 400,
        description: 'High intensity interval training for maximum calorie burn',
        exercises: []
      },
      {
        user: admin._id,
        name: 'Morning Yoga Flow',
        type: 'yoga',
        difficulty: 'beginner',
        duration: 45,
        calories: 200,
        description: 'Gentle yoga flow to start your day',
        exercises: []
      },
      {
        user: admin._id,
        name: 'Cycling Endurance',
        type: 'cycling',
        difficulty: 'intermediate',
        duration: 50,
        calories: 500,
        description: 'Build endurance with steady-state cycling',
        exercises: []
      },
      {
        user: admin._id,
        name: 'Core Pilates',
        type: 'pilates',
        difficulty: 'beginner',
        duration: 40,
        calories: 250,
        description: 'Strengthen your core with pilates exercises',
        exercises: []
      }
    ];

    await WorkoutNew.deleteMany({ user: admin._id });
    await WorkoutNew.insertMany(workouts);

    console.log('\n✅ Sample workouts added!');
    console.log(`Total: ${workouts.length} workouts`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addSampleWorkouts();
