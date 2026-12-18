const { loadSecrets } = require('../src/config/secrets');
(async () => {
  let pool;
  try {
    await loadSecrets();
    ({ pool } = require('../src/config/database'));
    const [rows] = await pool.query('SELECT DATABASE() AS database_name, VERSION() AS mysql_version');
    console.log('Database connection successful:', rows[0]);
  } catch (err) {
    console.error('Database connection failed:', err.message);
    process.exitCode = 1;
  } finally { if (pool) await pool.end(); }
})();