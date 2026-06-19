const { errorResponse } = require('../utils/response');

const validateRegister = (req, res, next) => {
  const { name, email, password, student_no } = req.body;
  if (!name || !email || !password || !student_no) {
    return errorResponse(res, 400, "Name, email, password, and student number are required");
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return errorResponse(res, 400, "Invalid email format");
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return errorResponse(res, 400, "Email and password are required");
  }
  next();
};

module.exports = { validateRegister, validateLogin };
