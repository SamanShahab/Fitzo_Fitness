const mongoose = require('mongoose');

// Connect to MongoDB (this will fail but that's okay for testing)
mongoose.connect('mongodb://localhost:27017/test', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).catch(err => console.log('MongoDB connection error:', err.message));

// Create a minimal schema to test
const testSchema = new mongoose.Schema({
  name: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

// Add pre-save middleware
testSchema.pre('save', function(next) {
  console.log('Pre-save middleware called');
  console.log('next type:', typeof next);
  console.log('next is function:', typeof next === 'function');
  if (typeof next !== 'function') {
    console.error('next is not a function!');
    return;
  }
  next();
});

const TestModel = mongoose.model('Test', testSchema);

// Test creating a document
async function test() {
  try {
    console.log('Testing minimal model...');
    const doc = new TestModel({ name: 'Test' });
    console.log('Document created');
    console.log('Calling save...');
    await doc.save();
    console.log('Save successful');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

test();