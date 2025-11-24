const { Pool } = require('pg');
const poolConfig = require('../config/database');

const pool = new Pool(poolConfig);

const connectDB = async () => {
  try {
    await pool.query('SELECT 1');
    console.log('Connected to PostgreSQL database');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

module.exports = { pool, connectDB }; 