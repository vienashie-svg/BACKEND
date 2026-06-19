const bcrypt = require('bcryptjs');
const { supabase, supabaseAdmin } = require('../config/supabase');
const { generateToken } = require('../utils/jwt');
const { successResponse, errorResponse } = require('../utils/response');

const register = async (req, res, next) => {
  try {
    const { name, email, password, student_no, contact_no, address } = req.body;

    const { data: existingUser } = await supabaseAdmin.from('users').select('email').eq('email', email).single();
    if (existingUser) return errorResponse(res, 409, "Email is already registered");

    const { data: existingStudent } = await supabaseAdmin.from('user_info').select('student_no').eq('student_no', student_no).single();
    if (existingStudent) return errorResponse(res, 409, "Student number is already registered");

    const hashedPassword = await bcrypt.hash(password, 10);
    const { data: newUser, error: userError } = await supabaseAdmin
      .from('users')
      .insert([{ email, password: hashedPassword }])
      .select('userid, email')
      .single();

    if (userError) throw userError;

    const { error: profileError } = await supabaseAdmin
      .from('user_info')
      .insert([{ student_no, userid: newUser.userid, name, contact_no, address }]);

    if (profileError) throw profileError;

    return successResponse(res, 201, { email: newUser.email }, "User registered successfully");
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { data: user, error } = await supabaseAdmin.from('users').select('userid, email, password').eq('email', email).single();
    if (error || !user) return errorResponse(res, 401, "Invalid email or password");

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) return errorResponse(res, 401, "Invalid email or password");

    const { data: userInfo } = await supabaseAdmin.from('user_info').select('student_no, name').eq('userid', user.userid).single();

    const token = generateToken({ userid: user.userid, email: user.email, student_no: userInfo?.student_no });
    return successResponse(res, 200, { token, user: { email: user.email, name: userInfo?.name } }, "Login successful");
  } catch (error) {
    next(error);
  }
};

const me = async (req, res, next) => {
  try {
    const userid = req.user.userid;
    const { data: user, error } = await supabase
      .from('user_info')
      .select('student_no, name, contact_no, address, users(email)')
      .eq('userid', userid)
      .single();

    if (error || !user) return errorResponse(res, 404, "User not found");

    const userData = {
      student_no: user.student_no,
      name: user.name,
      email: user.users.email,
      contact_no: user.contact_no,
      address: user.address
    };
    return successResponse(res, 200, userData, "Current user fetched successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, me };
