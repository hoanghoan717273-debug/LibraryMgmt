require('../src/config/env');
const {checkDatabase,pool}=require('../src/config/database');
(async()=>{
  try {
    await checkDatabase();
    const [rows]=await pool.query('SELECT DATABASE() AS database_name, VERSION() AS mysql_version');
    console.log('Database connection successful:',rows[0]);
    process.exitCode=0;
  } catch(err) {
    console.error('Database connection failed:',err.message);
    process.exitCode=1;
  } finally { await pool.end(); }
})();
