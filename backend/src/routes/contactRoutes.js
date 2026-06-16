const express = require('express');
const router = express.Router();
const {
  sendMessage,
  getMessages,
  getMessage,
  replyMessage,
  deleteMessage,
} = require('../controllers/contactController');
const { protect, admin } = require('../middleware/auth');

// Public route
router.post('/', sendMessage);

// Admin routes
router.use(protect, admin);
router.get('/', getMessages);
router.get('/:id', getMessage);
router.post('/:id/reply', replyMessage);
router.delete('/:id', deleteMessage);

module.exports = router;
