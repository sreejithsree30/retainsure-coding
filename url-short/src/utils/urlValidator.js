export const isValidUrl = (url) => {
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch {
    return false;
  }
};

export const normalizeUrl = (url) => {
  if (!url.match(/^https?:\/\//)) {
    return `https://${url}`;
  }
  return url;
};