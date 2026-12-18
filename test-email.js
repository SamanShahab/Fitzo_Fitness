const nodemailer = require('nodemailer');
require('dotenv').config();

const testEmail = async () => {
  console.log('🔍 Testing Email Configuration...\n');
  
  // Check environment variables
  console.log('📧 Email User:', process.env.EMAIL_USER);
  console.log('🔑 Email Pass:', process.env.EMAIL_PASS ? '***configured***' : 'NOT SET');
  console.log('');

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('❌ Email credentials not configured in .env file');
    return;
  }

  try {
    console.log('🔧 Creating transporter...');
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    console.log('✅ Transporter created successfully');
    
    console.log('🔍 Verifying connection...');
    await transporter.verify();
    console.log('✅ Email connection verified successfully');

    console.log('📤 Sending test email...');
    const testMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself for testing
      subject: 'Test Email - Fitzo Contact Form',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #ef4444;">🧪 Test Email from Fitzo</h2>
          <p>This is a test email to verify your email configuration is working correctly.</p>
          <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
          <p><strong>Status:</strong> ✅ Email service is working!</p>
        </div>
      `
    };

    const result = await transporter.sendMail(testMailOptions);
    console.log('✅ Test email sent successfully!');
    console.log('📧 Message ID:', result.messageId);
    console.log('');
    console.log('🎉 Email configuration is working correctly!');
    console.log('📬 Check your Gmail inbox for the test email.');
    
  } catch (error) {
    console.log('❌ Email test failed:');
    console.log('Error:', error.message);
    
    if (error.message.includes('Invalid login')) {
      console.log('');
      console.log('💡 Possible solutions:');
      console.log('1. Enable 2-Factor Authentication on your Gmail account');
      console.log('2. Generate an App Password for Gmail');
      console.log('3. Use the App Password instead of your regular password');
      console.log('4. Make sure "Less secure app access" is enabled (not recommended)');
    }
  }
};

testEmail();