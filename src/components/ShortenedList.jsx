import React from 'react';

function ShortenedList({ urls }) {
  const handleCopy = (url) => {
    navigator.clipboard.writeText(url);
    alert('Short URL copied to clipboard!');
  };

  return (
    <div className="list-container">
      <h2 className="list-title">Shortened URLs</h2>
      {urls.length === 0 ? (
        <p className="no-urls">No shortened URLs yet.</p>
      ) : (
        <ul className="url-list">
          {urls.map((url) => (
            <li key={url.id} className="url-item">
              <a href={url.shortUrl} target="_blank" rel="noopener noreferrer" className="url-link">
                {url.shortUrl}
              </a>
              <button onClick={() => handleCopy(url.shortUrl)} classCopy="copy-button">
                Copy
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ShortenedList;