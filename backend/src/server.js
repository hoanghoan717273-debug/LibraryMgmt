const { loadSecrets } = require('./config/secrets');

async function main() {
  await loadSecrets(); // phải chạy trước khi đọc config
  const app = require('./app');
  const { port, nodeEnv } = require('./config/env');
  const { pool } = require('./config/database');

  const server = app.listen(port, '0.0.0.0', () => console.log(`LibraryMgmt API listening on port ${port} (${nodeEnv})`));
  const shutdown = signal => {
    console.log(`${signal} received. Closing server...`);
    server.close(async () => { await pool.end(); process.exit(0); });
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

main().catch(err => { console.error('Startup failed:', err.name, err.message); process.exit(1); });