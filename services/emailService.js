const nodemailer = require('nodemailer');

// Create transporter (configure with your SMTP credentials or sendmail)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// If you want NO password (use server sendmail), replace above with:
// const transporter = nodemailer.createTransport({
//   sendmail: true,
//   newline: 'unix',
//   path: '/usr/sbin/sendmail',
// });

const sendEmail = async ({ to, subject, html, replyTo }) => {
  const mailOptions = {
    from: '"Mavhu Africa" <noreply@mavhu.com>', // fixed sender
    to,
    subject,
    html,
    replyTo,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Email send error:', error);
    throw new Error('Failed to send email');
  }
};

module.exports = { sendEmail };