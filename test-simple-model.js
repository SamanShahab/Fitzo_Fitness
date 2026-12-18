const mongoose = require('mongoose');

// Simple test to check if mongoose is working
console.log('Testing mongoose connection...');

// Try to connect to MongoDB
mongoose.connect('mongodb://localhost:27017/fittrack', {
}).then(() => {
  console.log('Connected to MongoDB successfully!');
  
  // Test basic mongoose functionality
  const testSchema = new mongoose.Schema({
    name: String,
    test: String
  });
  
  const TestModel = mongoose.model('Test', testSchema);
  console.log('Test model created successfully!');
  
  // Try to create a simple document
  const testDoc = new TestModel({
    name: 'test',
    test: 'document'
  });
  
  console.log('Test document created:', testDoc);
  
  mongoose.connection.close();
}).catch(err => {
  console.error('Error connecting to MongoDB:', err);
});