import React, { useState } from 'react';

function ShortenerForm({ onShorten }) {
  const [longUrl, setLongUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const urlPattern = /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)(\/[\w- ./?%&=]*)?$/;
    if (!urlPattern.test(longUrl)) {
      setError('Please enter a valid URL (e.g., https://example.com)');
      return;
    }
    setError('');
    onShorten(longUrl);
    setLongUrl('');
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form-content">
        <input
          type="text"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          placeholder="Enter URL to shorten"
          className="input-field"
        />
        <button type="submit" className="submit-button">
          Shorten
        </button>
        {error && <p className="error-message">{error}</p>}
      </form>
    </div>
  );
}

export default ShortenerForm;