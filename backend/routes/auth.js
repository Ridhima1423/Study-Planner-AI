const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Register route
router.post('/register', (req, res) => {
  try {
    const { name, email, password, semester } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Mock registration
    const mockUser = {
      _id: 'user-' + Date.now(),
      name,
      email,
      semester: semester || 6
    };

    const token = jwt.sign({ userId: mockUser._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: { id: mockUser._id, name: mockUser.name, email: mockUser.email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Login route
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const mockUser = {
      _id: 'user-' + email.split('@')[0],
      name: email.split('@')[0],
      email
    };

    const token = jwt.sign({ userId: mockUser._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });

    res.json({
      message: 'Login successful',
      token,
      user: { id: mockUser._id, name: mockUser.name, email: mockUser.email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;