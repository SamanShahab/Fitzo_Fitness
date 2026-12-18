const mongoose = require('mongoose');
const Class = require('./models/Class');

mongoose.connect('mongodb://localhost:27017/fitzo', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

async function updateClasses() {
  try {
    // Update all classes to add a sample video link
    const result = await Class.updateMany(
      { videoLink: { $exists: false } },
      { $set: { videoLink: 'https://www.youtube.com/embed/ml6cT4AZdqI' } }
    );
    
    console.log(`Updated ${result.modifiedCount} classes with video link`);
    
    // Show all classes
    const classes = await Class.find();
    console.log('\nAll classes:');
    classes.forEach(cls => {
      console.log(`- ${cls.name}: ${cls.videoLink || 'No video'}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

updateClasses();
