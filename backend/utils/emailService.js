const nodemailer = require('nodemailer');

const sendContactEmail = async (contactData) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('Email not configured, skipping email notification');
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const { name, email, phone, subject, message } = contactData;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email, // User can reply directly to submitter
      cc: process.env.EMAIL_CC, // Additional emails
      subject: `New Contact Form: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5;">
          <div style="background: linear-gradient(135deg, #ef4444, #dc2626); padding: 30px; border-radius: 10px 10px 0 0;">
            <h2 style="color: white; margin: 0;">New Contact Form Submission</h2>
          </div>
          <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px;">
            <p style="font-size: 16px; color: #333;"><strong>Name:</strong> ${name}</p>
            <p style="font-size: 16px; color: #333;"><strong>Email:</strong> ${email}</p>
            <p style="font-size: 16px; color: #333;"><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p style="font-size: 16px; color: #333;"><strong>Subject:</strong> ${subject}</p>
            <div style="margin-top: 20px; padding: 20px; background: #f9f9f9; border-left: 4px solid #ef4444; border-radius: 5px;">
              <p style="font-size: 16px; color: #333; margin: 0;"><strong>Message:</strong></p>
              <p style="font-size: 14px; color: #666; margin-top: 10px; line-height: 1.6;">${message}</p>
            </div>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Email send error:', error.message);
  }
};

module.exports = { sendContactEmail };
