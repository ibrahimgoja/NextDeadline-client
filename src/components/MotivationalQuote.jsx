import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';
import { apiUrl } from '../api';

export default function MotivationalQuote({ userId }) {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchQuote = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(apiUrl('/api/quotes/random'), {
        headers: { 'X-User-Id': String(userId) },
      });
      if (!res.ok) {
        throw new Error('Could not load quote');
      }
      const data = await res.json();
      setQuote(data);
    } catch {
      setError('Unable to load motivational quote right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, [userId]);

  return (
    <section className="motivational-quote-card" aria-label="Daily motivational quote">
      <div className="motivational-quote-header">
        <Quote size={20} aria-hidden="true" />
        <span>Daily Motivation</span>
        <button type="button" className="motivational-quote-refresh" onClick={fetchQuote} disabled={loading}>
          New quote
        </button>
      </div>
      {loading && <p className="motivational-quote-loading">Loading quote…</p>}
      {!loading && error && <p className="motivational-quote-error">{error}</p>}
      {!loading && !error && quote && (
        <>
          <blockquote className="motivational-quote-text">&ldquo;{quote.content}&rdquo;</blockquote>
          <cite className="motivational-quote-author">— {quote.author}</cite>
        </>
      )}
    </section>
  );
}
