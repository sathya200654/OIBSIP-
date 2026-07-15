const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify connection on startup (non-blocking)
transporter.verify((error) => {
  if (error) {
    console.log('⚠️  Email transporter not configured:', error.message);
    console.log('   Email features will be simulated (tokens logged to console).');
  } else {
    console.log('✅ Email transporter ready');
  }
});

module.exports = transporter;
