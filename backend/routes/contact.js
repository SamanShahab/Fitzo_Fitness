const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const { sendContactEmail } = require('../utils/emailService');

// Submit contact form
router.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ 
        success: false, 
        error: 'Please fill all required fields' 
      });
    }

    // Save to database
    const contact = new Contact({ name, email, phone, subject, message });
    await contact.save();

    // Try to send email (won't fail if email not configured)
    sendContactEmail({ name, email, phone, subject, message }).catch(err => 
      console.error('Email notification failed:', err.message)
    );

    res.json({ 
      success: true, 
      message: 'Message sent successfully!' 
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to send message' 
    });
  }
});

module.exports = router;

module.exports = router;
