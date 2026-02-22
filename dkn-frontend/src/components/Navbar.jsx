import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          DKN - Digital Knowledge Network
        </Link>
        <div className="navbar-links">
          {user ? (
            <>
              <Link to="/browse">Browse</Link>
              <Link to="/upload">Upload</Link>
              {(user.role === 'CHAMPION' || user.role === 'ADMIN') && (
                <Link to="/review">Review Queue</Link>
              )}
              {user.role === 'ADMIN' && (
                <Link to="/admin" className="admin-link">👨‍💼 Admin</Link>
              )}
              <span className="user-info">Welcome, {user.name}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
