const { sendEmail } = require('../services/emailService');

// Recipients (hardcoded as requested)
const RECIPIENTS = 'elizabeth.pambuka@gmail.com, dudleytmp@gmail.com, zpmakaza@gmail.com';

// Handle contact form submission
const submitContactForm = async (req, res) => {
  const { name, email, phone, organization, inquiryType, message } = req.body;

  if (!name || !email || !inquiryType || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const emailContent = `
    <h2>New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
    <p><strong>Organization:</strong> ${organization || 'Not provided'}</p>
    <p><strong>Inquiry Type:</strong> ${inquiryType}</p>
    <p><strong>Message:</strong><br/>${message}</p>
  `;

  try {
    await sendEmail({
      to: RECIPIENTS,
      subject: `Contact Form: ${inquiryType} from ${name}`,
      html: emailContent,
      replyTo: email,
    });
    res.status(200).json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send email' });
  }
};

// Handle demo request form
const submitDemoRequest = async (req, res) => {
  const { name, email, phone, organization, preferredDate, message } = req.body;

  if (!name || !email || !preferredDate) {
    return res.status(400).json({ error: 'Missing required fields (name, email, preferredDate)' });
  }

  const emailContent = `
    <h2>New Demo Request</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
    <p><strong>Organization:</strong> ${organization || 'Not provided'}</p>
    <p><strong>Preferred Demo Date:</strong> ${preferredDate}</p>
    <p><strong>Additional Message:</strong><br/>${message || 'None'}</p>
  `;

  try {
    await sendEmail({
      to: RECIPIENTS,
      subject: `Demo Request from ${name}`,
      html: emailContent,
      replyTo: email,
    });
    res.status(200).json({ success: true, message: 'Demo request sent' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send demo request' });
  }
};

module.exports = { submitContactForm, submitDemoRequest };