const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');
const { jwtSecret, jwtExpiresIn } = require('../config/env');
const { asyncHandler, HttpError } = require('../utils/http');
const { required } = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');

function requireStrings(fields) {
  const bad = Object.keys(fields).filter(k => typeof fields[k] !== 'string');
  if (bad.length) throw new HttpError(400, `Fields must be strings: ${bad.join(', ')}`);
}

router.post('/register', asyncHandler(async (req, res) => {
  required(req.body, ['username','email','password','full_name']);
  const { username, email, password, full_name, phone } = req.body;
  requireStrings({ username, email, password, full_name });
  if (String(password).length < 8) throw new HttpError(400, 'Password must be at least 8 characters.');
  const hash = await bcrypt.hash(password, 12);
  const [result] = await pool.execute(
    `INSERT INTO users (username,email,password_hash,full_name,phone,role,account_status)
     VALUES (?,?,?,?,?,'MEMBER','ACTIVE')`,
    [username.trim(), email.trim().toLowerCase(), hash, full_name.trim(), phone || null]
  );
  res.status(201).json({ success: true, data: { id: result.insertId, username, email, role: 'MEMBER' } });
}));

router.post('/login', asyncHandler(async (req, res) => {
  required(req.body, ['username','password']);
  requireStrings({ username: req.body.username, password: req.body.password });
  const [rows] = await pool.execute(
    `SELECT id,username,email,password_hash,full_name,role,account_status FROM users WHERE username=? OR email=? LIMIT 1`,
    [req.body.username.trim(), req.body.username.trim().toLowerCase()]
  );
  const user = rows[0];
  if (!user || user.account_status !== 'ACTIVE' || !(await bcrypt.compare(req.body.password, user.password_hash))) {
    throw new HttpError(401, 'Invalid credentials or inactive account.');
  }
  const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, jwtSecret, { expiresIn: jwtExpiresIn });
  delete user.password_hash;
  res.json({ success: true, data: { token, user } });
}));

router.get('/me', authenticate, asyncHandler(async (req, res) => {
  const [rows] = await pool.execute(
    `SELECT id,username,email,full_name,phone,role,account_status,created_at FROM users WHERE id=?`,
    [req.user.id]
  );
  if (!rows[0]) throw new HttpError(404, 'User not found.');
  res.json({ success: true, data: rows[0] });
}));
module.exports = router;