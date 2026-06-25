const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  enrollmentStatus: {
    type: String,
    enum: ['pending', 'review', 'approved'],
    default: 'pending'
  },
  savedCourses: [{ type: String }],
  tourProgress: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);