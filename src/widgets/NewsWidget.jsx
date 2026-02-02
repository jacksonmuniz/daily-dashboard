import React, { useState, useEffect } from 'react';
import './NewsWidget.css';

const RSS_URL = 'https://rss.nytimes.com/services/xml/rss/nyt/US.xml';
// Using a CORS proxy to bypass browser restrictions
const CORS_PROXY = 'https://api.allorigins.win/raw?url=';

const NewsWidget = ({ inModal = false }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNews = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(CORS_PROXY + encodeURIComponent(RSS_URL));

      if (!response.ok) {
        throw new Error('Failed to fetch news');
      }

      const text = await response.text();
      const parser = new DOMParser();
      const xml = parser.parseFromString(text, 'text/xml');

      const items = Array.from(xml.querySelectorAll('item')).slice(0, 5); // Get first 3 articles

      const parsedArticles = items.map((item, index) => {
        const title = item.querySelector('title')?.textContent || 'No title';
        const link = item.querySelector('link')?.textContent || '';
        const description = item.querySelector('description')?.textContent || 'No description available';
        const pubDate = item.querySelector('pubDate')?.textContent || '';
        const creator = item.querySelector('dc\\:creator, creator')?.textContent || 'NYTimes';

        // Strip HTML from description for preview
        const plainDescription = description.replace(/<[^>]*>/g, '');

        return {
          id: index,
          title,
          link,
          description: plainDescription,
          pubDate,
          creator,
        };
      });

      setArticles(parsedArticles);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (loading) return <div className="widget-loading">Loading news...</div>;
  if (error) return <div className="widget-error">Error: {error}</div>;

  return (
    <div className="news-widget">
      <div className="news-list">
        {articles.map(article => (
          <article key={article.id} className="news-item">
            <h4 className="news-title">{article.title}</h4>
            <div className="news-meta">
              <span className="news-source">{article.creator}</span>
              <span className="news-time">• {formatDate(article.pubDate)}</span>
            </div>
            {inModal && (
              <>
                <p className="news-description">{article.description}</p>
                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-link"
                >
                  Read full article →
                </a>
              </>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default NewsWidget;
