import React from 'react';
import './ConfirmDialog.css';

const ConfirmDialog = ({ title, message, onConfirm, onCancel, isLoading }) => {
  return (
    <div className="modal-overlay">
      <div className="confirm-dialog">
        <div className="confirm-header">
          <div className="warning-icon">⚠️</div>
          <h2>{title}</h2>
          <button className="close-button" onClick={onCancel}>
            ×
          </button>
        </div>

        <div className="confirm-content">
          <p>{message}</p>
          
          <div className="confirm-actions">
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={isLoading}
              className="btn-danger"
            >
              {isLoading ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;