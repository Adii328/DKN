import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createKnowledgeItem } from '../api/knowledge';
import './Upload.css';

const Upload = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    tags: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const tagsArray = formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);

      await createKnowledgeItem({
        title: formData.title,
        description: formData.description,
        content: formData.content,
        tags: tagsArray
      });

      setSuccess(true);
      setTimeout(() => {
        navigate('/browse');
      }, 2000);
    } catch (err) {
      setError(err.userMessage || err.response?.data?.error || err.message || 'Failed to upload knowledge item');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="upload-container">
        <div className="success-message">
          <h2>Knowledge item submitted successfully!</h2>
          <p>Your item is pending review. Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="upload-container">
      <div className="upload-box">
        <h2>Upload Knowledge</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              maxLength={200}
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              maxLength={1000}
            />
          </div>
          <div className="form-group">
            <label>Content *</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              required
              rows="10"
              maxLength={10000}
            />
          </div>
          <div className="form-group">
            <label>Tags (comma-separated)</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g., technology, best-practices, guide"
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Submitting...' : 'Submit for Review'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Upload;
