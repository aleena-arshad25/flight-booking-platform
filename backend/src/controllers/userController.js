const User = require('../models/User');
const cloudinary = require('../config/cloudinary');

// Mock users data (in production, this would be in database)
let users = [
  { id: 1, name: 'Admin', email: 'admin@example.com', role: 'admin', phone: '+1234567890', status: 'active', createdAt: '2026-01-01' },
  { id: 2, name: 'Leena', email: 'leena@example.com', role: 'user', phone: '+1234567891', status: 'active', createdAt: '2026-01-15' },
  { id: 3, name: 'Sara', email: 'sara@example.com', role: 'user', phone: '+1234567892', status: 'active', createdAt: '2026-02-01' },
];

let nextUserId = 4;

// @desc    Get all users (Admin only)
// @route   GET /api/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: users,
      count: users.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private/Admin
const getUser = async (req, res) => {
  try {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create user (Admin only)
// @route   POST /api/users
// @access  Private/Admin
const createUser = async (req, res) => {
  try {
    const { name, email, phone, role } = req.body;
    
    // Check if email exists
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const newUser = {
      id: nextUserId++,
      name,
      email,
      phone,
      role: role || 'user',
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };

    users.push(newUser);
    res.status(201).json({
      success: true,
      data: newUser,
      message: 'User created successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private
const updateUser = async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const { name, email, phone, role, status } = req.body;
    
    let user = users.find(u => u.id === userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if email is taken by another user
    if (email && email !== user.email) {
      const emailExists = users.find(u => u.email === email && u.id !== userId);
      if (emailExists) {
        return res.status(400).json({ message: 'Email already exists' });
      }
    }

    user = {
      ...user,
      name: name || user.name,
      email: email || user.email,
      phone: phone || user.phone,
      role: role || user.role,
      status: status || user.status,
    };

    // Update in array
    const index = users.findIndex(u => u.id === userId);
    users[index] = user;

    res.status(200).json({
      success: true,
      data: user,
      message: 'User updated successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete user (Admin only)
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    users = users.filter(u => u.id !== userId);
    res.status(200).json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get user profile
// @route   GET /api/users/me
// @access  Private
const getProfile = async (req, res) => {
  try {
    // Mock current user - in production get from token
    const currentUser = users.find(u => u.email === req.user?.email) || users[0];
    res.status(200).json({
      success: true,
      data: currentUser
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/me
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const userId = req.user?.id || 1;
    
    let user = users.find(u => u.id === userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if email is taken
    if (email && email !== user.email) {
      const emailExists = users.find(u => u.email === email && u.id !== userId);
      if (emailExists) {
        return res.status(400).json({ message: 'Email already exists' });
      }
    }

    user = {
      ...user,
      name: name || user.name,
      email: email || user.email,
      phone: phone || user.phone,
    };

    const index = users.findIndex(u => u.id === userId);
    users[index] = user;

    res.status(200).json({
      success: true,
      data: user,
      message: 'Profile updated successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Change password
// @route   PUT /api/users/change-password
// @access  Private
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    // In production, validate current password and update hash
    res.status(200).json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  getProfile,
  updateProfile,
  changePassword,
};