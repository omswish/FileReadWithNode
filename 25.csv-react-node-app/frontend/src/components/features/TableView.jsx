import React from 'react';

const TableView = ({ data, onEdit, onDelete }) => {
    if (!data || data.length === 0) {
        return <div style={{ textAlign: 'center', padding: '20px' }}>No records to display</div>;
    }

    const columns = Object.keys(data[0]).filter(col => col !== 'created_at');

    const buttonStyle = {
        padding: '5px 10px',
        marginRight: '5px',
        borderRadius: '4px',
        border: '1px solid #ddd',
        cursor: 'pointer',
        fontSize: '12px',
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
        <div style={{ overflowX: 'auto', marginTop: '20px' }}>
            <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                border: '1px solid #ddd'
            }}>
                <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                        {columns.map((key) => (
                            <th 
                                key={key}
                                style={{
                                    border: '1px solid #ddd',
                                    padding: '12px',
                                    textAlign: 'left',
                                    fontWeight: 'bold'
                                }}
                            >
                                {key}
                            </th>
                        ))}
                        <th style={{
                            border: '1px solid #ddd',
                            padding: '12px',
                            textAlign: 'center',
                            fontWeight: 'bold'
                        }}>
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={item.id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                            {columns.map((col) => (
                                <td 
                                    key={col}
                                    style={{
                                        border: '1px solid #ddd',
                                        padding: '12px'
                                    }}
                                >
                                    {item[col]}
                                </td>
                            ))}
                            <td style={{
                                border: '1px solid #ddd',
                                padding: '12px',
                                textAlign: 'center'
                            }}>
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
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TableView;