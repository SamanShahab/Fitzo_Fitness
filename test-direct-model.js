const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/fitness_tracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  console.log('Connected to MongoDB');

  // Define a simple schema
  const testSchema = new mongoose.Schema({
    name: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  });

  // Create model
  const TestModel = mongoose.model('Test', testSchema);

  try {
    console.log('Creating test document...');
    const doc = new TestModel({ name: 'Test Document' });
    console.log('Document created');
    
    console.log('Calling save...');
    const savedDoc = await doc.save();
    console.log('Save successful:', savedDoc._id);
  } catch (error) {
    console.error('Error:', error.message);
    console.error('Stack:', error.stack);
  } finally {
    mongoose.connection.close();
  }
}).catch(err => {
  console.error('MongoDB connection error:', err.message);
});