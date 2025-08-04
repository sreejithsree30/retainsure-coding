import React, { useEffect, useState } from 'react';
import { urlService } from '../services/urlService.js';

const RedirectHandler = ({ shortCode }) => {
  const [targetUrl, setTargetUrl] = useState(null);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    try {
      const url = urlService.redirectUrl(shortCode);
      setTargetUrl(url);
      
  
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            window.location.href = url;
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Short code not found');
    }
  }, [shortCode]);

  const handleManualRedirect = () => {
    if (targetUrl) {
      window.location.href = targetUrl;
    }
  };

  if (error) {
    return (
      <div className="redirect-container">
        <div className="redirect-card">
          <svg className="redirect-icon error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h1 className="redirect-title">URL Not Found</h1>
          <p className="redirect-description">
            The short URL you're looking for doesn't exist or has been deleted.
          </p>
          <div className="redirect-actions">
            <button
              onClick={() => window.location.href = '/'}
              className="redirect-btn primary"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="redirect-container">
      <div className="redirect-card">
        <svg className="redirect-icon success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
        
        <h1 className="redirect-title">Redirecting...</h1>
        <p className="redirect-description">
          You will be redirected to your destination in {countdown} seconds
        </p>
        
        {targetUrl && (
          <div className="redirect-info">
            <div className="redirect-path">
              <span>{shortCode}</span>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Destination</span>
            </div>
            <p className="redirect-destination">{targetUrl}</p>
          </div>
        )}
        
        <div className="redirect-actions">
          <button
            onClick={handleManualRedirect}
            className="redirect-btn primary"
          >
            Go Now
          </button>
          
          <button
            onClick={() => window.location.href = '/'}
            className="redirect-btn secondary"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default RedirectHandler;