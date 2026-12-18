const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI);

async function createAdmin() {
  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@admin.com' });
    if (existingAdmin) {
      console.log('\n✅ ADMIN USER ALREADY EXISTS!');
      console.log('═══════════════════════════════════════');
      console.log('📧 Email: admin@admin.com');
      console.log('🔑 Password: 12345678');
      console.log('═══════════════════════════════════════');
      process.exit(0);
    }
    
    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@admin.com',
      password: '12345678',
      role: 'admin'
    });
    
    console.log('\n✅ ADMIN USER CREATED SUCCESSFULLY!');
    console.log('═══════════════════════════════════════');
    console.log('📧 Email: admin@admin.com');
    console.log('🔑 Password: 12345678');
    console.log('👤 Role: admin');
    console.log('═══════════════════════════════════════');
    console.log('\n🚀 Ab login kar sakte ho!');
    console.log('\n⚠️  IMPORTANT: Ye credentials save kar lo!\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
    process.exit(1);
  }
}

createAdmin();
