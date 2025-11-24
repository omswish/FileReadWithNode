import React, { useState, useEffect } from 'react';
import FileUploader from './components/features/FileUploader';
import TableView from './components/features/TableView';
import CardView from './components/features/CardView';
import EditModal from './components/common/EditModal';
import { fetchRecords, updateRecord, deleteRecord } from './services/api';
import { VIEW_TYPES } from './constants';
import { globalStyles } from './styles/globals';

const App = () => {
    const [records, setRecords] = useState([]);
    const [view, setView] = useState(VIEW_TYPES.TABLE);
    const [error, setError] = useState(null);
    const [editingRecord, setEditingRecord] = useState(null);

    const loadRecords = async () => {
        try {
            const data = await fetchRecords();
            setRecords(data || []);
            setError(null);
        } catch (err) {
            console.error('Error loading records:', err);
            setError(err.message);
        }
    };

    useEffect(() => {
        loadRecords();
    }, []);

    const handleUploadSuccess = () => {
        loadRecords();
    };

    const toggleView = () => {
        setView(view === VIEW_TYPES.TABLE ? VIEW_TYPES.CARD : VIEW_TYPES.TABLE);
    };

    const handleEdit = (record) => {
        setEditingRecord(record);
    };

    const handleSaveEdit = async (updatedData) => {
        try {
            await updateRecord(editingRecord.id, updatedData);
            setEditingRecord(null);
            loadRecords();
            alert('Record updated successfully!');
        } catch (err) {
            throw err;
        }
    };

    const handleDeleteRecord = async (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            try {
                await deleteRecord(id);
                loadRecords();
                alert('Record deleted successfully!');
            } catch (err) {
                setError(err.message);
            }
        }
    };

    return (
        <div style={globalStyles.container}>
            <div style={globalStyles.header}>
                <h1>CSV Upload and Display</h1>
            </div>
            {error && <div style={globalStyles.error}>Error: {error}</div>}
            <FileUploader onUploadSuccess={handleUploadSuccess} />
            <button onClick={toggleView} style={globalStyles.button}>
                Switch to {view === VIEW_TYPES.TABLE ? 'Card' : 'Table'} View
            </button>
            <div style={{ marginTop: '20px' }}>
                {view === VIEW_TYPES.TABLE ? 
                    <TableView data={records} onEdit={handleEdit} onDelete={handleDeleteRecord} /> : 
                    <CardView data={records} onEdit={handleEdit} onDelete={handleDeleteRecord} />
                }
            </div>
            {editingRecord && (
                <EditModal
                    record={editingRecord}
                    onSave={handleSaveEdit}
                    onCancel={() => setEditingRecord(null)}
                />
            )}
        </div>
    );
};

export default App;