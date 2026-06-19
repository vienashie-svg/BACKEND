const express = require('express');
const router = express.Router();
const { getGrades } = require('../controllers/grades.controller');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, getGrades);

module.exports = router;
