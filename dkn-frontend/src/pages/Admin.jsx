import { useState, useEffect } from 'react';
import { getAdminDashboard, getAuditLogs, updateUserRole, forceApproveItem, forceRejectItem, disableUser, enableUser, getKnowledgeItems } from '../api/knowledge';
import './Admin.css';

const Admin = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      setLoading(true);
      const [dashboard, logs] = await Promise.all([
        getAdminDashboard(),
        getAuditLogs()
      ]);
      setDashboardData(dashboard);
      setAuditLogs(logs);
      setError('');
    } catch (err) {
      setError(err.userMessage || 'Failed to load admin data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await updateUserRole(userId, newRole);
      // Update local state
      setDashboardData(prev => ({
        ...prev,
        users: prev.users.map(user =>
          user.id === userId ? { ...user, role: newRole } : user
        )
      }));
    } catch (err) {
      console.error('Failed to update user role:', err);
      alert('Failed to update user role');
    }
  };

  const handleApproveItem = async (itemId) => {
    try {
      await forceApproveItem(itemId);
      alert('Item approved successfully');
    } catch (err) {
      console.error('Failed to approve item:', err);
      alert('Failed to approve item');
    }
  };

  const handleRejectItem = async (itemId) => {
    try {
      await forceRejectItem(itemId);
      alert('Item rejected successfully');
    } catch (err) {
      console.error('Failed to reject item:', err);
      alert('Failed to reject item');
    }
  };

  const handleDisableUser = async (userId) => {
    try {
      await disableUser(userId);
      setDashboardData(prev => ({
        ...prev,
        users: prev.users.map(user =>
          user.id === userId ? { ...user, active: false } : user
        )
      }));
      alert('User disabled successfully');
    } catch (err) {
      console.error('Failed to disable user:', err);
      alert('Failed to disable user');
    }
  };

  const handleEnableUser = async (userId) => {
    try {
      await enableUser(userId);
      setDashboardData(prev => ({
        ...prev,
        users: prev.users.map(user =>
          user.id === userId ? { ...user, active: true } : user
        )
      }));
      alert('User enabled successfully');
    } catch (err) {
      console.error('Failed to enable user:', err);
      alert('Failed to enable user');
    }
  };

  if (loading) {
    return <div className="admin-loading">Loading admin panel...</div>;
  }

  if (error) {
    return <div className="admin-error">{error}</div>;
  }

  if (!dashboardData) {
    return <div className="admin-error">No data available</div>;
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>🔐 Admin Dashboard</h1>
        <p>System overview and management</p>
      </div>

      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`tab-btn ${activeTab === 'activity' ? 'active' : ''}`}
          onClick={() => setActiveTab('activity')}
        >
          Activity Log
        </button>
        <button 
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button 
          className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
          onClick={() => setActiveTab('content')}
        >
          Content
        </button>
        <button 
          className={`tab-btn ${activeTab === 'actions' ? 'active' : ''}`}
          onClick={() => setActiveTab('actions')}
        >
          System Actions
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="admin-content">
          <div className="stats-grid">
            <div className="stat-card total">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <h3>Total Items</h3>
                <p className="stat-number">{dashboardData.totalItems}</p>
                <span className="stat-detail">Knowledge items</span>
              </div>
            </div>

            <div className="stat-card users">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <h3>Total Users</h3>
                <p className="stat-number">{dashboardData.totalUsers}</p>
                <span className="stat-detail">Registered users</span>
              </div>
            </div>

            <div className="stat-card approved">
              <div className="stat-icon">✅</div>
              <div className="stat-info">
                <h3>Approved</h3>
                <p className="stat-number">{dashboardData.approvedItems}</p>
                <span className="stat-detail">Published items</span>
              </div>
            </div>

            <div className="stat-card pending">
              <div className="stat-icon">⏳</div>
              <div className="stat-info">
                <h3>Pending Review</h3>
                <p className="stat-number">{dashboardData.pendingItems}</p>
                <span className="stat-detail">Awaiting approval</span>
              </div>
            </div>

            <div className="stat-card rejected">
              <div className="stat-icon">❌</div>
              <div className="stat-info">
                <h3>Rejected</h3>
                <p className="stat-number">{dashboardData.rejectedItems}</p>
                <span className="stat-detail">Not approved</span>
              </div>
            </div>

            <div className="stat-card reviews">
              <div className="stat-icon">🔍</div>
              <div className="stat-info">
                <h3>Total Reviews</h3>
                <p className="stat-number">{dashboardData.totalReviews}</p>
                <span className="stat-detail">Reviews submitted</span>
              </div>
            </div>
          </div>

          <div className="admin-section">
            <h2>User Breakdown</h2>
            <div className="users-breakdown">
              <div className="role-card">
                <div className="role-icon">👔</div>
                <h4>Consultants</h4>
                <p className="role-count">{dashboardData.consultants}</p>
                <span>Content creators</span>
              </div>
              <div className="role-card">
                <div className="role-icon">🏆</div>
                <h4>Champions</h4>
                <p className="role-count">{dashboardData.champions}</p>
                <span>Content reviewers</span>
              </div>
              <div className="role-card">
                <div className="role-icon">🔑</div>
                <h4>Admins</h4>
                <p className="role-count">{dashboardData.admins}</p>
                <span>System administrators</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity Log Tab */}
      {activeTab === 'activity' && (
        <div className="admin-content">
          <div className="admin-section">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              {auditLogs && auditLogs.length > 0 ? (
                auditLogs.map((log, idx) => (
                  <div key={idx} className="activity-item">
                    <div className="activity-icon">{getActivityIcon(log.action)}</div>
                    <div className="activity-details">
                      <p className="activity-action">
                        <strong>{log.userName}</strong> {getActivityText(log.action)}
                        <span className="activity-target">{log.itemTitle}</span>
                      </p>
                      <p className="activity-time">{formatTime(log.timestamp)}</p>
                    </div>
                    <div className="activity-status">
                      <span className={`status ${log.action.toLowerCase()}`}>
                        {log.action}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-data">No activity logs</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="admin-content">
          <div className="admin-section">
            <h2>All Users</h2>
            <div className="users-list">
              {dashboardData.users && dashboardData.users.length > 0 ? (
                dashboardData.users.map((user) => (
                  <div key={user.id} className="user-item">
                    <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                    <div className="user-info">
                      <p className="user-name">{user.name}</p>
                      <p className="user-email">{user.email}</p>
                    </div>
                    <div className="user-stats">
                      <span className="user-stat">
                        📝 {user.itemsCreated || 0} items
                      </span>
                      <span className="user-stat">
                        🔍 {user.reviewsSubmitted || 0} reviews
                      </span>
                    </div>
                    <div className="user-role">
                      <select 
                        value={user.role}
                        onChange={(e) => handleRoleChange(user.id, e.target.value)}
                        className="role-select"
                      >
                        <option value="CONSULTANT">👤 Consultant</option>
                        <option value="CHAMPION">⭐ Champion</option>
                        <option value="ADMIN">🔐 Admin</option>
                      </select>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-data">No users found</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Content Tab */}
      {activeTab === 'content' && (
        <div className="admin-content">
          <div className="admin-section">
            <h2>Content Management</h2>
            <div className="content-stats">
              <div className="content-card">
                <h4>📈 Content Distribution</h4>
                <div className="status-breakdown">
                  <div className="status-item">
                    <span className="status-label">Approved</span>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill approved" 
                        style={{width: `${(dashboardData.approvedItems / dashboardData.totalItems * 100) || 0}%`}}
                      ></div>
                    </div>
                    <span className="status-count">{dashboardData.approvedItems}/{dashboardData.totalItems}</span>
                  </div>
                  <div className="status-item">
                    <span className="status-label">Pending</span>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill pending" 
                        style={{width: `${(dashboardData.pendingItems / dashboardData.totalItems * 100) || 0}%`}}
                      ></div>
                    </div>
                    <span className="status-count">{dashboardData.pendingItems}/{dashboardData.totalItems}</span>
                  </div>
                  <div className="status-item">
                    <span className="status-label">Rejected</span>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill rejected" 
                        style={{width: `${(dashboardData.rejectedItems / dashboardData.totalItems * 100) || 0}%`}}
                      ></div>
                    </div>
                    <span className="status-count">{dashboardData.rejectedItems}/{dashboardData.totalItems}</span>
                  </div>
                </div>
              </div>

              <div className="content-card">
                <h4>📊 Review Statistics</h4>
                <div className="review-stats">
                  <p>Total Reviews: <strong>{dashboardData.totalReviews}</strong></p>
                  <p>Avg Reviews per Item: <strong>{(dashboardData.totalReviews / Math.max(dashboardData.totalItems, 1)).toFixed(1)}</strong></p>
                  <p>Items Under Review: <strong>{dashboardData.pendingItems}</strong></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* System Actions Tab */}
      {activeTab === 'actions' && (
        <div className="admin-actions">
          <div className="admin-section">
            <h2>⚙️ System Actions</h2>
            <p className="section-description">Administrative controls for system management</p>
            
            <div className="actions-grid">
              <div className="action-card">
                <h3>👥 User Management</h3>
                <p>Enable or disable user accounts</p>
                <div className="action-list">
                  {dashboardData.users && dashboardData.users.length > 0 ? (
                    dashboardData.users.map(user => (
                      <div key={user.id} className="action-item">
                        <div className="action-user-info">
                          <span className="action-user-name">{user.name}</span>
                          <span className="action-user-role">{user.role}</span>
                        </div>
                        <div className="action-buttons">
                          <button 
                            className={`action-btn ${(user.active === false) ? 'disabled' : ''}`}
                            onClick={() => handleDisableUser(user.id)}
                            disabled={user.active === false}
                          >
                            ❌ Disable
                          </button>
                          <button 
                            className={`action-btn ${(user.active !== false) ? 'disabled' : ''}`}
                            onClick={() => handleEnableUser(user.id)}
                            disabled={user.active !== false}
                          >
                            ✅ Enable
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="no-data">No users found</p>
                  )}
                </div>
              </div>

              <div className="action-card">
                <h3>📝 Content Moderation</h3>
                <p>Force approve or reject items (admin override)</p>
                <div className="action-list">
                  <p className="action-info">Pending items: {dashboardData.pendingItems}</p>
                  <p className="action-help">Use the Browse page to select items and perform actions here</p>
                </div>
              </div>

              <div className="action-card">
                <h3>🔍 System Permissions</h3>
                <p>Full access to all system functions</p>
                <div className="permissions-list">
                  <div className="permission-item">
                    <span className="check">✅</span> View all knowledge items
                  </div>
                  <div className="permission-item">
                    <span className="check">✅</span> Edit any content
                  </div>
                  <div className="permission-item">
                    <span className="check">✅</span> Approve/Reject submissions
                  </div>
                  <div className="permission-item">
                    <span className="check">✅</span> Manage user roles
                  </div>
                  <div className="permission-item">
                    <span className="check">✅</span> Access system logs
                  </div>
                  <div className="permission-item">
                    <span className="check">✅</span> Enable/Disable users
                  </div>
                  <div className="permission-item">
                    <span className="check">✅</span> Change user roles
                  </div>
                  <div className="permission-item">
                    <span className="check">✅</span> View audit logs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function getActivityIcon(action) {
  switch(action) {
    case 'CREATE': return '📝';
    case 'EDIT': return '✏️';
    case 'APPROVE': return '✅';
    case 'REJECT': return '❌';
    case 'REVIEW': return '🔍';
    case 'DELETE': return '🗑️';
    case 'LOGIN': return '🔓';
    case 'LOGOUT': return '🔒';
    default: return '📌';
  }
}

function getActivityText(action) {
  switch(action) {
    case 'CREATE': return 'created';
    case 'EDIT': return 'edited';
    case 'APPROVE': return 'approved';
    case 'REJECT': return 'rejected';
    case 'REVIEW': return 'reviewed';
    case 'DELETE': return 'deleted';
    case 'LOGIN': return 'logged in';
    case 'LOGOUT': return 'logged out';
    default: return 'performed action on';
  }
}

function formatTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}

export default Admin;
