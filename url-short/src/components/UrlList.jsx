import React, { useState } from 'react';
import { urlService } from '../services/urlService.js';

const UrlList = ({ urls, onUrlDeleted }) => {
  const [copiedId, setCopiedId] = useState(null);
  const [expandedStats, setExpandedStats] = useState(null);

  const copyToClipboard = async (shortUrl, id) => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDelete = (shortCode) => {
    if (window.confirm('Are you sure you want to delete this URL?')) {
      urlService.deleteUrl(shortCode);
      onUrlDeleted();
    }
  };

  const toggleStats = (id) => {
    setExpandedStats(expandedStats === id ? null : id);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (urls.length === 0) {
    return (
      <div className="card">
        <div className="url-list-empty">
          <svg className="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <h3 className="empty-title">No URLs yet</h3>
          <p className="empty-description">Start by shortening your first URL above</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="url-list-header">
        <h3>Your Shortened URLs</h3>
        <p>{urls.length} URL{urls.length !== 1 ? 's' : ''} created</p>
      </div>

      <div>
        {urls.map((url) => {
          const shortUrl = `${window.location.origin}/${url.shortCode}`;
          const isExpanded = expandedStats === url.id;
          
          return (
            <div key={url.id} className="url-item">
              <div className="url-item-main">
                <div className="url-item-content">
                  <div className="url-item-short">
                    <a href={shortUrl} className="short-url" target="_blank" rel="noopener noreferrer">
                      {shortUrl}
                    </a>
                    <div className="url-actions">
                      <button
                        onClick={() => copyToClipboard(shortUrl, url.id)}
                        className="icon-btn"
                        title="Copy to clipboard"
                      >
                        {copiedId === url.id ? (
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        )}
                      </button>
                      <button
                        onClick={() => window.open(shortUrl, '_blank')}
                        className="icon-btn"
                        title="Open URL"
                      >
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <p className="original-url">{url.originalUrl}</p>
                  <div className="url-meta">
                    <span>Created {formatDate(url.createdAt)}</span>
                    <span>{url.clicks} clicks</span>
                  </div>
                </div>

                <div className="url-controls">
                  <button
                    onClick={() => toggleStats(url.id)}
                    className="control-btn"
                    title="View analytics"
                  >
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(url.shortCode)}
                    className="control-btn delete"
                    title="Delete URL"
                  >
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="analytics-container">
                  <div className="analytics-grid">
                    <div className="analytics-card clicks">
                      <div className="analytics-value">{url.clicks}</div>
                      <div className="analytics-label">Total Clicks</div>
                    </div>
                    <div className="analytics-card created">
                      <div className="analytics-value">Created</div>
                      <div className="analytics-label">{formatDate(url.createdAt)}</div>
                    </div>
                    <div className="analytics-card last-clicked">
                      <div className="analytics-value">Last Clicked</div>
                      <div className="analytics-label">
                        {url.lastClicked ? formatDate(url.lastClicked) : 'Never'}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UrlList;