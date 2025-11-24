import { API_BASE_URL } from '../constants';

/**
 * Upload CSV file to backend
 * @param {File} file - File object from input
 * @returns {Promise} - Response from server
 */
export const uploadCSV = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to upload CSV file');
    }

    return response.json();
};

/**
 * Fetch all records from backend
 * @returns {Promise<Array>} - Array of records
 */
export const fetchRecords = async () => {
    const response = await fetch(`${API_BASE_URL}/records`);

    if (!response.ok) {
        throw new Error('Failed to fetch records');
    }

    return response.json();
};

/**
 * Update a record
 * @param {number} id - Record ID
 * @param {Object} data - Updated record data
 * @returns {Promise<Object>} - Updated record
 */
export const updateRecord = async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/records/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update record');
    }

    return response.json();
};

/**
 * Delete a record
 * @param {number} id - Record ID
 * @returns {Promise<Object>} - Deletion result
 */
export const deleteRecord = async (id) => {
    const response = await fetch(`${API_BASE_URL}/records/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete record');
    }

    return response.json();
};
