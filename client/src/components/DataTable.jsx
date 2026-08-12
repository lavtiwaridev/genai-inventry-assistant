import React from 'react';
import { Edit2, Trash2, Plus } from 'lucide-react';
import './DataTable.css';

const DataTable = ({ title, columns, data, onEdit, onDelete, onAdd, userRole = 'Admin' }) => {
  const isAdmin = userRole === 'Admin';

  return (
    <div>
      <div className="table-header-row">
        <h2 className="title datatable-title">{title}</h2>
        {isAdmin && (
          <button className="btn btn-primary" onClick={onAdd}>
            <Plus size={18} />
            Add New
          </button>
        )}
      </div>
      
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col, index) => (
                <th key={index}>{col.header}</th>
              ))}
              {isAdmin && <th className="datatable-actions-header">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {columns.map((col, colIndex) => (
                    <td key={colIndex}>{row[col.accessor]}</td>
                  ))}
                  {isAdmin && (
                    <td>
                      <div className="action-buttons datatable-action-buttons">
                        <button 
                          className="btn btn-secondary datatable-action-btn"
                          onClick={() => onEdit(row)}
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          className="btn btn-secondary datatable-action-btn datatable-action-btn-danger"
                          onClick={() => onDelete(row)}
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={isAdmin ? columns.length + 1 : columns.length} className="datatable-empty-cell">
                  No data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
