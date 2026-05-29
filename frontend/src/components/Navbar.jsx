import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully.');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          <span className="nav-logo">&#128203;</span>
          <span className="nav-title">Internship Tracker</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Dashboard</Link>
          <Link to="/applications" className="nav-link">Applications</Link>
          <div className="nav-right">
            <button onClick={toggleDarkMode} className="icon-btn" title="Toggle theme">
              {darkMode ? '\u2600\uFE0F' : '\uD83C\uDF19'}
            </button>
            <span className="nav-user">{user?.name}</span>
            <button onClick={handleLogout} className="btn btn-sm btn-outline">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
