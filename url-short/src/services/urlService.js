import { generateShortCode, isShortCodeUnique } from '../utils/shortCodeGenerator.js';
import { isValidUrl, normalizeUrl } from '../utils/urlValidator.js';

const STORAGE_KEY = 'shortenedUrls';

class UrlService {
  getStoredUrls() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  saveUrls(urls) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
    } catch (error) {
      console.error('Failed to save URLs:', error);
    }
  }

  shortenUrl(originalUrl) {
    const normalizedUrl = normalizeUrl(originalUrl);
    
    if (!isValidUrl(normalizedUrl)) {
      throw new Error('Invalid URL');
    }

    const existingUrls = this.getStoredUrls();
    
    const existing = existingUrls.find(url => url.originalUrl === normalizedUrl);
    if (existing) {
      return {
        shortCode: existing.shortCode,
        shortUrl: `${window.location.origin}/${existing.shortCode}`
      };
    }

    let shortCode;
    do {
      shortCode = generateShortCode();
    } while (!isShortCodeUnique(shortCode, existingUrls));

    const newUrl = {
      id: Date.now().toString(),
      originalUrl: normalizedUrl,
      shortCode,
      clicks: 0,
      createdAt: new Date().toISOString()
    };

    existingUrls.push(newUrl);
    this.saveUrls(existingUrls);

    return {
      shortCode,
      shortUrl: `${window.location.origin}/${shortCode}`
    };
  }

  redirectUrl(shortCode) {
    const urls = this.getStoredUrls();
    const url = urls.find(u => u.shortCode === shortCode);
    
    if (!url) {
      throw new Error('not found');
    }

    url.clicks++;
    url.lastClicked = new Date().toISOString();
    this.saveUrls(urls);

    return url.originalUrl;
  }

  getUrlStats(shortCode) {
    const urls = this.getStoredUrls();
    const url = urls.find(u => u.shortCode === shortCode);
    
    if (!url) {
      throw new Error('not found');
    }

    return {
      url: url.originalUrl,
      clicks: url.clicks,
      createdAt: url.createdAt,
      lastClicked: url.lastClicked
    };
  }

  getAllUrls() {
    return this.getStoredUrls();
  }

  deleteUrl(shortCode) {
    const urls = this.getStoredUrls();
    const filteredUrls = urls.filter(url => url.shortCode !== shortCode);
    this.saveUrls(filteredUrls);
  }
}

export const urlService = new UrlService();