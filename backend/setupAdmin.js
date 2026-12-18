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

const User = mongoose.model('User', userSchema);

async function setupAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Delete existing admin if exists
    await User.deleteOne({ email: 'admin@admin.com' });
    
    // Hash password
    const hashedPassword = await bcrypt.hash('12345678', 10);
    
    // Create admin
    await User.create({
      name: 'Admin',
      email: 'admin@admin.com',
      password: hashedPassword,
      role: 'admin'
    });

    console.log('\n✅ ADMIN CREATED SUCCESSFULLY!');
    console.log('═══════════════════════════════════════');
    console.log('📧 Email: admin@admin.com');
    console.log('🔑 Password: 12345678');
    console.log('═══════════════════════════════════════\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

setupAdmin();
