import React from 'react';
import './ErrorAlert.css';

const ErrorAlert = ({ message, onDismiss }) => {
  return (
    <div className="error-alert">
      <div className="error-content">
        <span className="error-icon">⚠️</span>
        <p className="error-message">{message}</p>
        <button onClick={onDismiss} className="dismiss-button">
          ×
        </button>
      </div>
    </div>
  );
};

export default ErrorAlert;