const { errorResponse } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  console.error('Unhandled error:', err);
  const message = err?.message || err?.toString() || JSON.stringify(err);
  return errorResponse(res, 500, message || "Internal Server Error");
};

module.exports = errorHandler;
