const { errorResponse } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  return errorResponse(res, 500, "Internal Server Error");
};

module.exports = errorHandler;
