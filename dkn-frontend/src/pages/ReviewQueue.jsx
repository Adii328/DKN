import { useState, useEffect } from 'react';
import { getPendingItems, reviewKnowledgeItem } from '../api/knowledge';
import './ReviewQueue.css';

const ReviewQueue = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reviewing, setReviewing] = useState(null);
  const [reviewData, setReviewData] = useState({
    decision: 'APPROVED',
    comment: ''
  });

  useEffect(() => {
    loadPendingItems();
  }, []);

  const loadPendingItems = async () => {
    try {
      setLoading(true);
      const data = await getPendingItems();
      setItems(data);
      setError('');
    } catch (err) {
      setError(err.userMessage || 'Failed to load pending items');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async (itemId) => {
    try {
      await reviewKnowledgeItem(itemId, reviewData);
      setReviewing(null);
      setReviewData({ decision: 'APPROVED', comment: '' });
      loadPendingItems();
    } catch (err) {
      setError(err.userMessage || err.response?.data?.error || 'Failed to submit review');
      console.error(err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="review-container">
      <div className="review-header">
        <h1>Review Queue</h1>
        <p>Items pending review</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : items.length === 0 ? (
        <div className="no-items">No items pending review.</div>
      ) : (
        <div className="review-items">
          {items.map((item) => (
            <div key={item.id} className="review-item">
              <div className="review-item-header">
                <h3>{item.title}</h3>
                <span className="item-date">{formatDate(item.createdAt)}</span>
              </div>
              <div className="review-item-meta">
                <strong>Author:</strong> {item.author?.name || 'Unknown'}
              </div>
              {item.description && (
                <div className="review-item-description">
                  <strong>Description:</strong> {item.description}
                </div>
              )}
              <div className="review-item-content">
                <strong>Content:</strong>
                <div className="content-preview">{item.content}</div>
              </div>
              {item.tags && item.tags.length > 0 && (
                <div className="review-item-tags">
                  {item.tags.map((tag) => (
                    <span key={tag.id} className="tag">
                      {tag.name}
                    </span>
                  ))}
                </div>
              )}

              {reviewing === item.id ? (
                <div className="review-form">
                  <div className="form-group">
                    <label>Decision</label>
                    <select
                      value={reviewData.decision}
                      onChange={(e) =>
                        setReviewData({ ...reviewData, decision: e.target.value })
                      }
                    >
                      <option value="APPROVED">Approve</option>
                      <option value="REJECTED">Reject</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Comment (optional)</label>
                    <textarea
                      value={reviewData.comment}
                      onChange={(e) =>
                        setReviewData({ ...reviewData, comment: e.target.value })
                      }
                      rows="3"
                      placeholder="Add a comment..."
                    />
                  </div>
                  <div className="review-actions">
                    <button
                      onClick={() => handleReview(item.id)}
                      className="submit-review-btn"
                    >
                      Submit Review
                    </button>
                    <button
                      onClick={() => {
                        setReviewing(null);
                        setReviewData({ decision: 'APPROVED', comment: '' });
                      }}
                      className="cancel-btn"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setReviewing(item.id)}
                  className="review-btn"
                >
                  Review
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewQueue;
