import React from 'react';

const CardView = ({ data, onEdit, onDelete }) => {
    if (!data || data.length === 0) {
        return <div style={{ textAlign: 'center', padding: '20px' }}>No records to display</div>;
    }

    const buttonStyle = {
        padding: '6px 12px',
        marginRight: '5px',
        borderRadius: '4px',
        border: '1px solid #ddd',
        cursor: 'pointer',
        fontSize: '13px',
    };

    const editButtonStyle = {
        ...buttonStyle,
        backgroundColor: '#2196F3',
        color: 'white',
    };

    const deleteButtonStyle = {
        ...buttonStyle,
        backgroundColor: '#f44336',
        color: 'white',
    };

    return (
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginTop: '20px' }}>
            {data.map((item) => (
                <div 
                    key={item.id}
                    style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '15px',
                        width: '280px',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        backgroundColor: '#f9f9f9'
                    }}
                >
                    {Object.entries(item).filter(([key]) => key !== 'created_at').map(([key, value]) => (
                        <div key={key} style={{ marginBottom: '10px' }}>
                            <strong>{key}:</strong> {value}
                        </div>
                    ))}
                    <div style={{ marginTop: '15px' }}>
                        <button
                            onClick={() => onEdit(item)}
                            style={editButtonStyle}
                        >
                            Edit
                        </button>
                        <button
                            onClick={() => onDelete(item.id)}
                            style={deleteButtonStyle}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CardView;