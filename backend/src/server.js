const app=require('./app');
const {port,nodeEnv}=require('./config/env');
const {pool}=require('./config/database');

const server=app.listen(port,'0.0.0.0',()=>console.log(`LibraryMgmt API listening on port ${port} (${nodeEnv})`));
async function shutdown(signal) {
  console.log(`${signal} received. Closing server...`);
  server.close(async()=>{await pool.end();process.exit(0);});
}
process.on('SIGTERM',()=>shutdown('SIGTERM'));
process.on('SIGINT',()=>shutdown('SIGINT'));
