// Database configuration
require('dotenv').config();

const poolConfig = {};

if (process.env.DATABASE_URL) {
  poolConfig.connectionString = process.env.DATABASE_URL;
} else {
  poolConfig.user = process.env.DB_USER || process.env.PGUSER;
  poolConfig.host = process.env.DB_HOST || process.env.PGHOST || 'localhost';
  poolConfig.database = process.env.DB_NAME || process.env.PGDATABASE;
  poolConfig.password = process.env.DB_PASSWORD || process.env.PGPASSWORD;
  poolConfig.port = process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : (process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5432);
}

module.exports = poolConfig;
