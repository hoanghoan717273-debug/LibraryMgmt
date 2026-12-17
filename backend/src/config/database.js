const mysql = require('mysql2/promise');
const { db } = require('./env');

const pool = mysql.createPool({
  ...db,
  allowPublicKeyRetrieval: ['127.0.0.1', 'localhost'].includes(db.host),
  waitForConnections: true,
  connectionLimit: db.connectionLimit,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  charset: 'utf8mb4',
  timezone: 'Z'
});

async function checkDatabase() {
  const [rows] = await pool.query('SELECT 1 AS connected');
  return rows[0].connected === 1;
}

module.exports = { pool, checkDatabase };