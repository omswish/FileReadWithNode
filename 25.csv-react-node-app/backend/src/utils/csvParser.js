// Utility functions for CSV processing
const fs = require('fs');
const csvParser = require('csv-parser');

/**
 * Parse CSV file from file path
 * @param {string} filePath - Path to CSV file
 * @returns {Promise<Array>} - Array of parsed records
 */
async function parseCsvFile(filePath) {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(csvParser())
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', (err) => reject(err));
  });
}

/**
 * Validate CSV record structure
 * @param {Object} record - Record to validate
 * @returns {boolean} - True if valid
 */
function isValidRecord(record) {
  return record && typeof record === 'object';
}

/**
 * Clean up uploaded file
 * @param {string} filePath - Path to file
 */
function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err && err.code !== 'ENOENT') {
      console.error(`Error deleting file ${filePath}:`, err);
    }
  });
}

module.exports = {
  parseCsvFile,
  isValidRecord,
  deleteFile,
};
