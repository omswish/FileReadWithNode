// Frontend constants
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const VIEW_TYPES = {
  TABLE: 'table',
  CARD: 'card',
};

export const MESSAGES = {
  UPLOAD_SUCCESS: 'CSV uploaded successfully!',
  UPLOAD_ERROR: 'Failed to upload CSV file',
  NO_RECORDS: 'No records to display',
  SELECT_FILE: 'Please select a CSV file',
};
