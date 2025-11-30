import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import VoiceAssistant from './VoiceAssistant';

const Navigation = () => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const handleVoiceCommand = (command) => {
    switch (command) {
      case 'home':
        navigate('/');
        break;
      case 'crops':
        navigate('/crops');
        break;
      case 'help':
        navigate('/help');
        break;
      case 'weather':
        navigate('/weather');
        break;
      case 'dashboard':
        if (user) {
          navigate(`/${user.role}-dashboard`);
        }
        break;
      default:
        break;
    }
  };

  const getDashboardLink = () => {
    if (!user) return null;
    return `/${user.role}-dashboard`;
  };

  const getDashboardLabel = () => {
    if (!user) return '';
    switch (user.role) {
      case 'admin': return 'Admin Panel';
      case 'farmer': return 'My Farm';
      case 'expert': return 'Expert Panel';
      default: return 'Dashboard';
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">AgriGo</Link>
      </div>

      <div className="nav-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          {t('nav.home')}
        </Link>
        <Link to="/crops" className={location.pathname === '/crops' ? 'active' : ''}>
          {t('nav.crops')}
        </Link>
        <Link to="/help" className={location.pathname === '/help' ? 'active' : ''}>
          {t('nav.help')}
        </Link>
        <Link to="/weather" className={location.pathname === '/weather' ? 'active' : ''}>
          {t('nav.weather')}
        </Link>
        {user && getDashboardLink() && (
          <Link to={getDashboardLink()} className={location.pathname === getDashboardLink() ? 'active' : ''}>
            {getDashboardLabel()}
          </Link>
        )}
        <Link to="/help-dashboard" className={location.pathname === '/help-dashboard' ? 'active' : ''}>
          Help Center
        </Link>
      </div>

      <div className="nav-right">
        {user ? (
          <div className="user-menu">
            <div className="user-info">
              <span className="user-avatar">{user.avatar}</span>
              <span className="user-name">{user.name}</span>
            </div>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        ) : (
          <div className="auth-links">
            <Link to="/login" className="auth-link">Login</Link>
            <Link to="/signup" className="auth-link signup">Sign Up</Link>
          </div>
        )}
        <VoiceAssistant onCommand={handleVoiceCommand} />
        <div className="language-selector">
          <button onClick={() => changeLanguage('en')}>EN</button>
          <button onClick={() => changeLanguage('hi')}>HI</button>
          <button onClick={() => changeLanguage('te')}>TE</button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;