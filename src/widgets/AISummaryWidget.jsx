import React, { useState } from 'react';
import './AISummaryWidget.css';

const AISummaryWidget = () => {
  const [prompt, setPrompt] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);

    // Placeholder: Replace with actual AI API call
    // Example API integration:
    // try {
    //   const response = await fetch('https://api.openai.com/...', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ prompt }),
    //   });
    //   const data = await response.json();
    //   setSummary(data.summary);
    // } catch (err) {
    //   setError(err.message);
    // } finally {
    //   setLoading(false);
    // }

    // Simulated response
    setTimeout(() => {
      setSummary('This is a placeholder AI summary. Connect to an AI service (OpenAI, Anthropic, etc.) to generate real summaries based on your prompt.');
      setLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  return (
    <div className="ai-summary-widget">
      <div className="ai-input-section">
        <textarea
          className="ai-input"
          placeholder="Enter text or topic to summarize..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyPress={handleKeyPress}
          rows={3}
        />
        <button
          className="ai-generate-button"
          onClick={handleGenerate}
          disabled={!prompt.trim() || loading}
        >
          {loading ? '⏳ Generating...' : '✨ Generate'}
        </button>
      </div>
      {error && <div className="ai-error">Error: {error}</div>}
      {summary && (
        <div className="ai-output">
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
};

export default AISummaryWidget;
