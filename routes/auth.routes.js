const express = require('express');
const router = express.Router();
const { register, login, me } = require('../controllers/auth.controller');
const { validateRegister, validateLogin } = require('../middleware/validate');
const authMiddleware = require('../middleware/auth');

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.get('/me', authMiddleware, me);

module.exports = router;
