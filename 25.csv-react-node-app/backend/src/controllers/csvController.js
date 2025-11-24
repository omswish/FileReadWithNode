const fs = require('fs');
const { pool } = require('../db');
const { parseCsvFile, deleteFile } = require('../utils/csvParser');

/**
 * Insert CSV rows into database
 * @param {Array} rows - Array of records to insert
 * @returns {Promise<Object>} - Result with count of inserted rows
 */
async function insertRows(rows) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const insertText = 'INSERT INTO records(name, email, age, city) VALUES ($1, $2, $3, $4)';
    for (const row of rows) {
      const age = row.age ? parseInt(row.age, 10) : null;
      await client.query(insertText, [row.name || null, row.email || null, age, row.city || null]);
    }
    await client.query('COMMIT');
    return { inserted: rows.length };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

/**
 * Fetch all records from database
 * @returns {Promise<Array>} - Array of all records
 */
async function fetchAll() {
  const res = await pool.query('SELECT * FROM records ORDER BY id DESC');
  return res.rows;
}

/**
 * Update a single record
 * @param {number} id - Record ID
 * @param {Object} data - Updated data
 * @returns {Promise<Object>} - Updated record
 */
async function updateRecord(id, { name, email, age, city }) {
  const updateText = 'UPDATE records SET name = $1, email = $2, age = $3, city = $4 WHERE id = $5 RETURNING *';
  const parsedAge = age ? parseInt(age, 10) : null;
  const res = await pool.query(updateText, [name, email, parsedAge, city, id]);
  if (res.rows.length === 0) {
    throw new Error('Record not found');
  }
  return res.rows[0];
}

/**
 * Delete a single record
 * @param {number} id - Record ID
 * @returns {Promise<Object>} - Deletion result
 */
async function deleteRecord(id) {
  const deleteText = 'DELETE FROM records WHERE id = $1 RETURNING id';
  const res = await pool.query(deleteText, [id]);
  if (res.rows.length === 0) {
    throw new Error('Record not found');
  }
  return { deleted: true, id };
}

/**
 * Handle CSV file upload
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function uploadCsv(req, res) {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const rows = await parseCsvFile(file.path);
    if (rows.length === 0) {
      deleteFile(file.path);
      return res.status(400).json({ error: 'CSV file is empty' });
    }

    await insertRows(rows);
    deleteFile(file.path);
    res.json({ success: true, inserted: rows.length });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: err.message });
  }
}

/**
 * Fetch all records endpoint
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function getRecords(req, res) {
  try {
    const rows = await fetchAll();
    res.json(rows);
  } catch (err) {
    console.error('Fetch error:', err);
    res.status(500).json({ error: err.message });
  }
}

/**
 * Update record endpoint
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function putRecord(req, res) {
  try {
    const { id } = req.params;
    const { name, email, age, city } = req.body;
    
    if (!id) {
      return res.status(400).json({ error: 'Record ID is required' });
    }

    const updated = await updateRecord(parseInt(id, 10), { name, email, age, city });
    res.json(updated);
  } catch (err) {
    console.error('Update error:', err);
    res.status(500).json({ error: err.message });
  }
}

/**
 * Delete record endpoint
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function removeRecord(req, res) {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ error: 'Record ID is required' });
    }

    const result = await deleteRecord(parseInt(id, 10));
    res.json(result);
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).json({ error: err.message });
  }
}

module.exports = { uploadCsv, getRecords, putRecord, removeRecord, insertRows, fetchAll, updateRecord, deleteRecord }; 