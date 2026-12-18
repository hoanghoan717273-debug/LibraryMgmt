const { HttpError } = require('../utils/http');
function required(body, fields) {
  const missing = fields.filter(k => body[k] === undefined || body[k] === null || body[k] === '');
  if (missing.length) throw new HttpError(400, `Missing required fields: ${missing.join(', ')}`);
}
function positiveId(value, name='id') {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1) throw new HttpError(400, `${name} must be a positive integer.`);
  return n;
}
module.exports = { required, positiveId };
