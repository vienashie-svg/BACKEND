const express = require('express');
const router = express.Router();
const { getFeedback } = require('../controllers/feedback.controller');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, getFeedback);

module.exports = router;
