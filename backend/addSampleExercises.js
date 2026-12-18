const mongoose = require('mongoose');
require('dotenv').config();

const exerciseSchema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  name: String,
  target: String,
  targetMuscle: String,
  difficulty: String,
  sets: Number,
  reps: Number,
  duration: Number,
  rest: Number,
  weight: Number,
  calories: Number,
  demoVideo: String,
  instructions: String,
  type: String,
  createdAt: { type: Date, default: Date.now }
});

const Exercise = mongoose.model('Exercise', exerciseSchema);

async function addSampleExercises() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Get admin user
    const User = mongoose.model('User', new mongoose.Schema({ email: String }));
    const admin = await User.findOne({ email: 'admin@admin.com' });
    
    if (!admin) {
      console.log('❌ Admin user not found');
      process.exit(1);
    }

    const exercises = [
      {
        user: admin._id,
        name: 'Bench Press',
        target: 'Chest, Triceps, Shoulders',
        targetMuscle: 'Chest',
        difficulty: 'intermediate',
        sets: 4,
        reps: 10,
        duration: null,
        rest: 60,
        weight: 40,
        calories: 220,
        demoVideo: 'https://example.com/bench-press',
        instructions: '1. Lie on bench\n2. Grip barbell\n3. Lower to chest\n4. Press up',
        type: 'strength'
      },
      {
        user: admin._id,
        name: 'Squats',
        target: 'Legs, Glutes, Core',
        targetMuscle: 'Legs',
        difficulty: 'intermediate',
        sets: 4,
        reps: 12,
        duration: null,
        rest: 90,
        weight: 60,
        calories: 280,
        demoVideo: 'https://example.com/squats',
        instructions: '1. Stand with feet shoulder-width\n2. Lower down\n3. Keep back straight\n4. Push up',
        type: 'strength'
      },
      {
        user: admin._id,
        name: 'Deadlift',
        target: 'Back, Legs, Core',
        targetMuscle: 'Back',
        difficulty: 'advanced',
        sets: 3,
        reps: 8,
        duration: null,
        rest: 120,
        weight: 80,
        calories: 320,
        demoVideo: 'https://example.com/deadlift',
        instructions: '1. Stand over barbell\n2. Grip bar\n3. Lift with legs\n4. Stand straight',
        type: 'strength'
      },
      {
        user: admin._id,
        name: 'Pull-ups',
        target: 'Back, Biceps, Shoulders',
        targetMuscle: 'Back',
        difficulty: 'intermediate',
        sets: 3,
        reps: 10,
        duration: null,
        rest: 60,
        weight: null,
        calories: 150,
        demoVideo: 'https://example.com/pullups',
        instructions: '1. Hang from bar\n2. Pull up\n3. Chin over bar\n4. Lower down',
        type: 'strength'
      },
      {
        user: admin._id,
        name: 'Running',
        target: 'Cardio, Legs',
        targetMuscle: 'Cardio',
        difficulty: 'beginner',
        sets: 1,
        reps: null,
        duration: 1800,
        rest: null,
        weight: null,
        calories: 400,
        demoVideo: 'https://example.com/running',
        instructions: '1. Warm up\n2. Maintain steady pace\n3. Breathe rhythmically\n4. Cool down',
        type: 'cardio'
      }
    ];

    await Exercise.deleteMany({ user: admin._id });
    await Exercise.insertMany(exercises);

    console.log('\n✅ Sample exercises added!');
    console.log(`Total: ${exercises.length} exercises`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addSampleExercises();
