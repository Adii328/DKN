import { Link } from 'react-router-dom';
import './KnowledgeCard.css';

const KnowledgeCard = ({ item }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="knowledge-card">
      <Link to={`/details/${item.id}`} className="card-link">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-description">{item.description || 'No description'}</p>
        <div className="card-meta">
          <span className="card-author">By {item.author?.name || 'Unknown'}</span>
          <span className="card-date">{formatDate(item.createdAt)}</span>
        </div>
        {item.tags && item.tags.length > 0 && (
          <div className="card-tags">
            {item.tags.map((tag) => (
              <span key={tag.id} className="tag">
                {tag.name}
              </span>
            ))}
          </div>
        )}
        <div className={`card-status status-${item.status?.toLowerCase()}`}>
          {item.status}
        </div>
      </Link>
    </div>
  );
};

export default KnowledgeCard;
