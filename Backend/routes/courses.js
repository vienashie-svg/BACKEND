const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// Get saved courses
router.get('/saved', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user.savedCourses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Save a course
router.post('/save', protect, async (req, res) => {
  try {
    const { course } = req.body;
    const user = await User.findById(req.user.id);
    if (!user.savedCourses.includes(course)) {
      user.savedCourses.push(course);
      await user.save();
    }
    res.json(user.savedCourses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;