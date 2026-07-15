const transporter = require('../config/mailer');
require('dotenv').config();

const sendEmail = async (to, subject, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"PEETZA 🍕" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log(`📧 Email sent to ${to}: ${info.messageId}`);
    return true;
  } catch (error) {
    console.error(`❌ Email failed to ${to}:`, error.message);
    // Don't throw — email failure shouldn't crash the app
    return false;
  }
};

const sendVerificationEmail = async (email, token) => {
  const verifyUrl = `${process.env.CLIENT_URL}/verify-email/${token}`;
  const html = `
    <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #1a1a1a; color: #fff; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #FF6B35, #D32F2F); padding: 40px; text-align: center;">
        <h1 style="margin: 0; font-size: 36px;">🍕 PEETZA</h1>
        <p style="margin: 8px 0 0; opacity: 0.9;">Verify Your Email</p>
      </div>
      <div style="padding: 40px;">
        <p style="font-size: 16px; color: #ccc;">Welcome to PEETZA! Click the button below to verify your email address:</p>
        <div style="text-align: center; margin: 32px 0;">
          <a href="${verifyUrl}" style="background: #FF6B35; color: #fff; padding: 14px 40px; border-radius: 30px; text-decoration: none; font-weight: 600; font-size: 16px; display: inline-block;">Verify Email</a>
        </div>
        <p style="font-size: 13px; color: #888;">If you didn't create an account, you can ignore this email.</p>
        <p style="font-size: 12px; color: #555; margin-top: 24px;">Link: ${verifyUrl}</p>
      </div>
    </div>
  `;
  console.log(`🔗 Verification link for ${email}: ${verifyUrl}`);
  return sendEmail(email, 'Verify your PEETZA account 🍕', html);
};

const sendPasswordResetEmail = async (email, token) => {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${token}`;
  const html = `
    <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #1a1a1a; color: #fff; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #FF6B35, #D32F2F); padding: 40px; text-align: center;">
        <h1 style="margin: 0; font-size: 36px;">🍕 PEETZA</h1>
        <p style="margin: 8px 0 0; opacity: 0.9;">Password Reset</p>
      </div>
      <div style="padding: 40px;">
        <p style="font-size: 16px; color: #ccc;">You requested a password reset. Click the button below:</p>
        <div style="text-align: center; margin: 32px 0;">
          <a href="${resetUrl}" style="background: #FF6B35; color: #fff; padding: 14px 40px; border-radius: 30px; text-decoration: none; font-weight: 600; font-size: 16px; display: inline-block;">Reset Password</a>
        </div>
        <p style="font-size: 13px; color: #888;">This link expires in 1 hour. If you didn't request this, ignore this email.</p>
        <p style="font-size: 12px; color: #555; margin-top: 24px;">Link: ${resetUrl}</p>
      </div>
    </div>
  `;
  console.log(`🔗 Reset link for ${email}: ${resetUrl}`);
  return sendEmail(email, 'Reset your PEETZA password', html);
};

const sendStockAlertEmail = async (lowStockItems) => {
  const itemRows = lowStockItems.map(item =>
    `<tr>
      <td style="padding: 10px; border-bottom: 1px solid #333;">${item.image} ${item.name}</td>
      <td style="padding: 10px; border-bottom: 1px solid #333; text-transform: capitalize;">${item.category}</td>
      <td style="padding: 10px; border-bottom: 1px solid #333; color: #EF4444; font-weight: 600;">${item.quantity}</td>
      <td style="padding: 10px; border-bottom: 1px solid #333;">${item.threshold}</td>
    </tr>`
  ).join('');

  const html = `
    <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #1a1a1a; color: #fff; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #EF4444, #B91C1C); padding: 40px; text-align: center;">
        <h1 style="margin: 0; font-size: 36px;">⚠️ Low Stock Alert</h1>
        <p style="margin: 8px 0 0; opacity: 0.9;">PEETZA Inventory Warning</p>
      </div>
      <div style="padding: 40px;">
        <p style="font-size: 16px; color: #ccc;">The following items are running low:</p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0; color: #ccc;">
          <thead>
            <tr style="border-bottom: 2px solid #FF6B35;">
              <th style="padding: 10px; text-align: left;">Item</th>
              <th style="padding: 10px; text-align: left;">Category</th>
              <th style="padding: 10px; text-align: left;">Stock</th>
              <th style="padding: 10px; text-align: left;">Threshold</th>
            </tr>
          </thead>
          <tbody>${itemRows}</tbody>
        </table>
        <p style="font-size: 13px; color: #888;">Please restock these items as soon as possible.</p>
      </div>
    </div>
  `;
  return sendEmail(process.env.ADMIN_EMAIL, '⚠️ PEETZA Low Stock Alert', html);
};

module.exports = { sendEmail, sendVerificationEmail, sendPasswordResetEmail, sendStockAlertEmail };
