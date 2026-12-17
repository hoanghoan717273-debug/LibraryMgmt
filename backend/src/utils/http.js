class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}
const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const notFound = (req, res, next) => next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`));
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  let status = err.status || 500;
  let message = err.message || 'Internal server error';
  if (err.code === 'ER_DUP_ENTRY') { status = 409; message = 'A record with the same unique value already exists.'; }
  if (err.code === 'ER_NO_REFERENCED_ROW_2') { status = 400; message = 'Referenced record does not exist.'; }
  if (err.code === 'ER_ROW_IS_REFERENCED_2') { status = 409; message = 'This record is in use and cannot be deleted.'; }
  if (err.sqlState === '45000' || err.code === 'ER_SIGNAL_EXCEPTION') { status = 409; }
  if (status >= 500) {
    console.error(err);
    if (process.env.NODE_ENV === 'production') message = 'Internal server error';
  }
  res.status(status).json({ success: false, message, ...(err.details ? { details: err.details } : {}) });
}
module.exports = { HttpError, asyncHandler, notFound, errorHandler };
