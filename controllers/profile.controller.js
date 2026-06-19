const { supabase } = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');

const getProfile = async (req, res, next) => {
  try {
    const userid = req.user.userid;
    const { data: profile, error } = await supabase
      .from('user_info')
      .select('student_no, name, contact_no, address, users(email)')
      .eq('userid', userid)
      .single();

    if (error || !profile) return errorResponse(res, 404, "Profile not found");

    const profileData = {
      student_no: profile.student_no,
      name: profile.name,
      email: profile.users.email,
      contact_no: profile.contact_no,
      address: profile.address
    };

    return successResponse(res, 200, profileData, "Profile fetched successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile };
