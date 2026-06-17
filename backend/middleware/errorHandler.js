function errorHandler(err, req, res, next) {
  console.error('[Error]', err.message);
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message,
    code: err.code || null,
  });
}

module.exports = errorHandler;
