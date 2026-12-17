require('dotenv').config();

const MAP = { username: 'DB_USER', password: 'DB_PASSWORD', host: 'DB_HOST', port: 'DB_PORT', dbname: 'DB_NAME', jwt_secret: 'JWT_SECRET' };

async function loadSecrets() {
  const SecretId = process.env.DB_SECRET_ID;
  if (!SecretId) return;
  const { SecretsManagerClient, GetSecretValueCommand } = require('@aws-sdk/client-secrets-manager');
  const client = new SecretsManagerClient({ region: process.env.AWS_REGION || 'us-east-1' });
  const { SecretString } = await client.send(new GetSecretValueCommand({ SecretId }));
  const secret = JSON.parse(SecretString);
  for (const [key, envName] of Object.entries(MAP)) {
    if (secret[key] !== undefined) process.env[envName] = String(secret[key]);
  }
}

module.exports = { loadSecrets };