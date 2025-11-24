const express = require('express');
const multer = require('multer');
const path = require('path');
const { uploadCsv, getRecords, putRecord, removeRecord } = require('../controllers/csvController');

const router = express.Router();
const uploadDir = path.join(__dirname, '../../uploads');

// Configure multer for file uploads
const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

/**
 * POST /api/upload
 * Upload and process CSV file
 */
router.post('/upload', upload.single('file'), uploadCsv);

/**
 * GET /api/records
 * Retrieve all records from database
 */
router.get('/records', getRecords);

/**
 * PUT /api/records/:id
 * Update a record
 */
router.put('/records/:id', putRecord);

/**
 * DELETE /api/records/:id
 * Delete a record
 */
router.delete('/records/:id', removeRecord);

module.exports = router;