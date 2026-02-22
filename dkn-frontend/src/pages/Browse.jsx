import { useState, useEffect } from 'react';
import { searchKnowledge, getKnowledgeItems } from '../api/knowledge';
import KnowledgeCard from '../components/KnowledgeCard';
import './Browse.css';

const Browse = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      const data = await getKnowledgeItems();
      setItems(data);
      setError('');
    } catch (err) {
      setError(err.userMessage || 'Failed to load knowledge items');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      loadItems();
      return;
    }

    try {
      setLoading(true);
      const data = await searchKnowledge(searchTerm);
      setItems(data);
      setError('');
    } catch (err) {
      setError(err.userMessage || 'Search failed');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="browse-container">
      <div className="browse-header">
        <h1>Browse Knowledge</h1>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search knowledge items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">Search</button>
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                loadItems();
              }}
              className="clear-btn"
            >
              Clear
            </button>
          )}
        </form>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : items.length === 0 ? (
        <div className="no-items">No knowledge items found.</div>
      ) : (
        <div className="items-grid">
          {items.map((item) => (
            <KnowledgeCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Browse;
