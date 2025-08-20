import React, { useState } from 'react';
import ShortenerForm from './components/ShortenerForm';
import ShortenedList from './components/ShortenedList';
import './App.css';

function App() {
  const [shortenedUrls, setShortenedUrls] = useState([]);

  const handleShorten = (longUrl) => {
    const shortId = Math.random().toString(36).substr(2, 8);
    const shortUrl = `${window.location.origin}/s/${shortId}`;
    const newShortenedUrl = { longUrl, shortUrl, id: shortId };
    setShortenedUrls((prev) => [newShortenedUrl, ...prev]);
  };

  return (
    <div className="app-container">
      <h1 className="app-title">URL Shortener</h1>
      <ShortenerForm onShorten={handleShorten} />
      <ShortenedList urls={shortenedUrls} />
    </div>
  );
}

export default App;