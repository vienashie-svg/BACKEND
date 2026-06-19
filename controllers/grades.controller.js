const { supabase } = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');

const getGrades = async (req, res, next) => {
  try {
    const student_no = req.user.student_no;
    if (!student_no) return errorResponse(res, 400, "Student number missing from token");

    const { data: grades, error } = await supabase
      .from('grades')
      .select('prelim_grade, midterm_grade, final_grade')
      .eq('student_no', student_no)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    if (!grades) return successResponse(res, 200, null, "No grades found");

    const prelim = parseFloat(grades.prelim_grade) || 0;
    const midterm = parseFloat(grades.midterm_grade) || 0;
    const final = parseFloat(grades.final_grade) || 0;
    const average = parseFloat(((prelim + midterm + final) / 3).toFixed(2));

    return successResponse(res, 200, { prelim_grade: prelim, midterm_grade: midterm, final_grade: final, average }, "Grades fetched");
  } catch (error) {
    next(error);
  }
};

module.exports = { getGrades };
