const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

const createRecord = async (data) => {
    const query = 'INSERT INTO records(column1, column2, column3) VALUES($1, $2, $3) RETURNING *';
    const values = [data.column1, data.column2, data.column3];
    const result = await pool.query(query, values);
    return result.rows[0];
};

const getAllRecords = async () => {
    const query = 'SELECT * FROM records';
    const result = await pool.query(query);
    return result.rows;
};

module.exports = {
    createRecord,
    getAllRecords,
};