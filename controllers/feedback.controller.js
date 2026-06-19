const { supabase } = require('../config/supabase');
const { successResponse } = require('../utils/response');

const getFeedback = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const offset = (page - 1) * limit;

    let query = supabase.from('feedback').select('*', { count: 'exact' });

    if (search) {
      query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`);
    }

    const { data: feedbackList, count, error } = await query
      .order('published_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    const responseData = {
      items: feedbackList,
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit)
    };

    return successResponse(res, 200, responseData, "Feedback fetched successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = { getFeedback };
