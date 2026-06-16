const sendEmail = require('../config/email');

const sendVerificationEmail = async (email, name, verificationToken) => {
  const verificationUrl = `${process.env.FRONTEND_URL}/verify-email/${verificationToken}`;
  
  const html = `
    <div style="max-width: 600px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif;">
      <h2 style="color: #2563eb;">Welcome to Flight Booking Platform!</h2>
      <p>Dear ${name},</p>
      <p>Thank you for registering with us. Please verify your email address by clicking the button below:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${verificationUrl}" style="background-color: #2563eb; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
          Verify Email
        </a>
      </div>
      <p>Or copy and paste this link in your browser:</p>
      <p style="color: #2563eb; word-break: break-all;">${verificationUrl}</p>
      <p>This link will expire in 24 hours.</p>
      <p>If you didn't create an account, please ignore this email.</p>
      <hr style="margin: 30px 0;">
      <p style="color: #666; font-size: 14px;">© 2024 Flight Booking Platform. All rights reserved.</p>
    </div>
  `;

  return sendEmail({
    email,
    subject: 'Verify Your Email Address',
    html,
  });
};

const sendPasswordResetEmail = async (email, name, resetToken) => {
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
  
  const html = `
    <div style="max-width: 600px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif;">
      <h2 style="color: #2563eb;">Reset Your Password</h2>
      <p>Dear ${name},</p>
      <p>You requested to reset your password. Click the button below to set a new password:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${resetUrl}" style="background-color: #2563eb; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
          Reset Password
        </a>
      </div>
      <p>Or copy and paste this link in your browser:</p>
      <p style="color: #2563eb; word-break: break-all;">${resetUrl}</p>
      <p>This link will expire in 1 hour.</p>
      <p>If you didn't request a password reset, please ignore this email.</p>
      <hr style="margin: 30px 0;">
      <p style="color: #666; font-size: 14px;">© 2024 Flight Booking Platform. All rights reserved.</p>
    </div>
  `;

  return sendEmail({
    email,
    subject: 'Password Reset Request',
    html,
  });
};

const sendBookingConfirmationEmail = async (email, name, bookingDetails) => {
  const html = `
    <div style="max-width: 600px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif;">
      <h2 style="color: #2563eb;">Booking Confirmation</h2>
      <p>Dear ${name},</p>
      <p>Your flight booking has been confirmed!</p>
      <div style="background-color: #f3f4f6; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Booking ID:</strong> ${bookingDetails.bookingId}</p>
        <p><strong>Flight:</strong> ${bookingDetails.flightNumber}</p>
        <p><strong>From:</strong> ${bookingDetails.departure}</p>
        <p><strong>To:</strong> ${bookingDetails.arrival}</p>
        <p><strong>Date:</strong> ${bookingDetails.date}</p>
        <p><strong>Passengers:</strong> ${bookingDetails.passengers}</p>
        <p><strong>Total Amount:</strong> $${bookingDetails.totalAmount}</p>
      </div>
      <p>Thank you for choosing us!</p>
      <hr style="margin: 30px 0;">
      <p style="color: #666; font-size: 14px;">© 2024 Flight Booking Platform. All rights reserved.</p>
    </div>
  `;

  return sendEmail({
    email,
    subject: 'Booking Confirmation',
    html,
  });
};

module.exports = {
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendBookingConfirmationEmail,
};
