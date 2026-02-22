import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getKnowledgeItemById } from '../api/knowledge';
import './Details.css';

const Details = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadItem();
  }, [id]);

  const loadItem = async () => {
    try {
      setLoading(true);
      const data = await getKnowledgeItemById(id);
      setItem(data);
      setError('');
    } catch (err) {
      setError(err.userMessage || 'Failed to load knowledge item');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="details-container"><div className="loading">Loading...</div></div>;
  }

  if (error || !item) {
    return <div className="details-container"><div className="error-message">{error || 'Item not found'}</div></div>;
  }

  return (
    <div className="details-container">
      <div className="details-box">
        <div className="details-header">
          <h1>{item.title}</h1>
          <div className={`status-badge status-${item.status?.toLowerCase()}`}>
            {item.status}
          </div>
        </div>

        <div className="details-meta">
          <div className="meta-item">
            <strong>Author:</strong> {item.author?.name || 'Unknown'}
          </div>
          <div className="meta-item">
            <strong>Created:</strong> {formatDate(item.createdAt)}
          </div>
          {item.updatedAt && item.updatedAt !== item.createdAt && (
            <div className="meta-item">
              <strong>Updated:</strong> {formatDate(item.updatedAt)}
            </div>
          )}
        </div>

        {item.description && (
          <div className="details-section">
            <h3>Description</h3>
            <p>{item.description}</p>
          </div>
        )}

        <div className="details-section">
          <h3>Content</h3>
          <div className="content-box">{item.content}</div>
        </div>

        {item.tags && item.tags.length > 0 && (
          <div className="details-section">
            <h3>Tags</h3>
            <div className="tags-list">
              {item.tags.map((tag) => (
                <span key={tag.id} className="tag">
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Details;
