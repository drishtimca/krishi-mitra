import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Sprout, LogOut, User, Languages } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { lang, toggleLang, t } = useLang();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <div className="brand-icon">
            <Sprout size={22} />
          </div>
          <span>{t('brand')}</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" className="nav-link" end>{t('home')}</NavLink>
          <NavLink to="/farmers" className="nav-link">{t('farmers')}</NavLink>
          <NavLink to="/crops" className="nav-link">{t('crops')}</NavLink>
          <NavLink to="/assistant" className="nav-link">{t('assistant')}</NavLink>
          <NavLink to="/mandi" className="nav-link">{t('mandi')}</NavLink>
          <NavLink to="/calendar" className="nav-link">{t('calendar')}</NavLink>
          <NavLink to="/marketplace" className="nav-link">{t('marketplace')}</NavLink>
          <NavLink to="/community" className="nav-link">{t('schemes')}</NavLink>
        </nav>

        <div className="nav-actions">
          <button onClick={toggleLang} className="btn btn-outline btn-sm" title="Switch Language">
            <Languages size={15} /> {lang === 'en' ? 'हिंदी' : 'EN'}
          </button>
          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-outline btn-sm">
                <User size={16} />
                {user.name.split(' ')[0]}
              </Link>
              <button onClick={handleLogout} className="btn btn-danger btn-sm" title="Logout">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <Link to="/auth" className="btn btn-primary btn-sm">
              {t('login')}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
