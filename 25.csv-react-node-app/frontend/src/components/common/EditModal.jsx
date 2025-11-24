import React, { useState, useEffect } from 'react';

const EditModal = ({ record, onSave, onCancel }) => {
    const [formData, setFormData] = useState(record);
    const [error, setError] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setFormData(record);
    }, [record]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email) {
            setError('Name and email are required');
            return;
        }

        setSaving(true);
        try {
            await onSave(formData);
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const modalStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    };

    const contentStyle = {
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        maxWidth: '500px',
        width: '90%',
    };

    const inputStyle = {
        width: '100%',
        padding: '8px',
        marginBottom: '15px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '14px',
        boxSizing: 'border-box',
    };

    const buttonStyle = {
        padding: '8px 15px',
        marginRight: '10px',
        borderRadius: '4px',
        border: '1px solid #ddd',
        cursor: 'pointer',
        fontSize: '14px',
    };

    return (
        <div style={modalStyle}>
            <div style={contentStyle}>
                <h2>Edit Record</h2>
                {error && <div style={{ color: 'red', marginBottom: '15px' }}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <label>
                        Name:
                        <input
                            type="text"
                            name="name"
                            value={formData.name || ''}
                            onChange={handleChange}
                            style={inputStyle}
                        />
                    </label>
                    <label>
                        Email:
                        <input
                            type="email"
                            name="email"
                            value={formData.email || ''}
                            onChange={handleChange}
                            style={inputStyle}
                        />
                    </label>
                    <label>
                        Age:
                        <input
                            type="number"
                            name="age"
                            value={formData.age || ''}
                            onChange={handleChange}
                            style={inputStyle}
                        />
                    </label>
                    <label>
                        City:
                        <input
                            type="text"
                            name="city"
                            value={formData.city || ''}
                            onChange={handleChange}
                            style={inputStyle}
                        />
                    </label>
                    <div style={{ marginTop: '20px' }}>
                        <button
                            type="submit"
                            disabled={saving}
                            style={{
                                ...buttonStyle,
                                backgroundColor: '#4CAF50',
                                color: 'white',
                                cursor: saving ? 'not-allowed' : 'pointer',
                            }}
                        >
                            {saving ? 'Saving...' : 'Save'}
                        </button>
                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={saving}
                            style={{
                                ...buttonStyle,
                                cursor: saving ? 'not-allowed' : 'pointer',
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditModal;
