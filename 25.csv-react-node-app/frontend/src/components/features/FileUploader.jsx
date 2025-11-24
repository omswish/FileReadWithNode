import React, { useState } from 'react';
import { uploadCSV } from '../../services/api';

const FileUploader = ({ onUploadSuccess }) => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleFileChange = (event) => {
        setFile(event.target.files[0]);
        setError(null);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!file) {
            setError('Please select a CSV file');
            return;
        }

        setLoading(true);
        try {
            const response = await uploadCSV(file);
            console.log('Upload successful:', response);
            setFile(null);
            setError(null);
            if (onUploadSuccess) onUploadSuccess();
            alert('CSV uploaded successfully!');
        } catch (err) {
            console.error('Error uploading file:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px' }}>
            <h2>Upload CSV File</h2>
            {error && <div style={{ color: 'red', marginBottom: '10px' }}>Error: {error}</div>}
            <form onSubmit={handleSubmit}>
                <input 
                    type="file" 
                    accept=".csv" 
                    onChange={handleFileChange}
                    disabled={loading}
                    style={{ marginRight: '10px' }}
                />
                <button 
                    type="submit" 
                    disabled={loading}
                    style={{ padding: '8px 15px', cursor: loading ? 'not-allowed' : 'pointer' }}
                >
                    {loading ? 'Uploading...' : 'Upload'}
                </button>
            </form>
        </div>
    );
};

export default FileUploader;