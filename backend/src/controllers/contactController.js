const ContactMessage = require('../models/ContactMessage');
const sendEmail = require('../config/email');

// @desc    Send contact message
// @route   POST /api/contact
// @access  Public
const sendMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const contactMessage = await ContactMessage.create({
      name,
      email,
      subject,
      message,
    });

    // Send notification email to admin
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@flightbooking.com';
    await sendEmail({
      email: adminEmail,
      subject: `New Contact Message: ${subject}`,
      html: `
        <div style="max-width: 600px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif;">
          <h2>New Contact Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
          <hr>
          <p>Message ID: ${contactMessage._id}</p>
        </div>
      `,
    });

    res.status(201).json({
      success: true,
      message: 'Message sent successfully. We will get back to you soon.',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all messages (Admin only)
// @route   GET /api/contact
// @access  Private/Admin
const getMessages = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const messages = await ContactMessage.find(query)
      .populate('repliedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await ContactMessage.countDocuments(query);

    res.status(200).json({
      success: true,
      data: messages,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single message (Admin only)
// @route   GET /api/contact/:id
// @access  Private/Admin
const getMessage = async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id)
      .populate('repliedBy', 'name email');

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Mark as read if not already
    if (message.status === 'pending') {
      message.status = 'read';
      await message.save();
    }

    res.status(200).json({
      success: true,
      data: message,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Reply to message (Admin only)
// @route   POST /api/contact/:id/reply
// @access  Private/Admin
const replyMessage = async (req, res) => {
  try {
    const { replyMessage } = req.body;
    const message = await ContactMessage.findById(req.params.id);

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    message.status = 'replied';
    message.replyMessage = replyMessage;
    message.repliedBy = req.user._id;
    message.repliedAt = new Date();
    await message.save();

    // Send reply email to user
    await sendEmail({
      email: message.email,
      subject: `Re: ${message.subject}`,
      html: `
        <div style="max-width: 600px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif;">
          <h2>Response to Your Message</h2>
          <p>Dear ${message.name},</p>
          <p>Thank you for your message. Here is our response:</p>
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 5px; margin: 20px 0;">
            ${replyMessage}
          </div>
          <p>If you have any further questions, please don&apos;t hesitate to contact us.</p>
          <hr>
          <p style="color: #666; font-size: 14px;">Original message:</p>
          <p style="color: #666; font-size: 14px;">${message.message}</p>
        </div>
      `,
    });

    res.status(200).json({
      success: true,
      data: message,
      message: 'Reply sent successfully',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete message (Admin only)
// @route   DELETE /api/contact/:id
// @access  Private/Admin
const deleteMessage = async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id);

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    await message.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Message deleted successfully',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  sendMessage,
  getMessages,
  getMessage,
  replyMessage,
  deleteMessage,
};
