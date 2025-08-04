import React, { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import UrlShortener from './components/UrlShortener.jsx';
import UrlList from './components/UrlList.jsx';
import RedirectHandler from './components/RedirectHandler.jsx';
import { urlService } from './services/urlService.js';

function App() {
  const [urls, setUrls] = useState([]);
  const [isRedirectMode, setIsRedirectMode] = useState(false);
  const [shortCode, setShortCode] = useState(null);

  useEffect(() => {
    const path = window.location.pathname;
    if (path !== '/' && path.length > 1) {
      const code = path.substring(1);
      if (code.length === 6) {
        setShortCode(code);
        setIsRedirectMode(true);
        return;
      }
    }
    loadUrls();
  }, []);

  const loadUrls = () => {
    const storedUrls = urlService.getAllUrls();
    const sortedUrls = storedUrls.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    setUrls(sortedUrls);
  };

  const handleUrlShortened = () => {
    loadUrls();
  };

  const handleUrlDeleted = () => {
    loadUrls();
  };

  
  if (isRedirectMode && shortCode) {
    return <RedirectHandler shortCode={shortCode} />;
  }

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <div className="content-wrapper">
            <UrlShortener onUrlShortened={handleUrlShortened} />
            <UrlList urls={urls} onUrlDeleted={handleUrlDeleted} />
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p>Built with React and JavaScript • Data stored locally in your browser</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;