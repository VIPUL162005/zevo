import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
            <path d="M0 11L8 0H20L28 11L20 22H8L0 11Z" fill="#E8A020" opacity="0.15"/>
            <path d="M4 11L10 2H18L24 11" stroke="#E8A020" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M24 11L18 20H10L4 11" stroke="#E8A020" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
          </svg>
          <span className="navbar__brand">ZEVO</span>
        </Link>

        {/* Desktop nav */}
        <div className="navbar__links">
          <NavLink to="/cars" className={({ isActive }) => isActive ? 'navbar__link navbar__link--active' : 'navbar__link'}>
            Cars
          </NavLink>
          <NavLink to="/cars?tab=locations" className="navbar__link">
            Locations
          </NavLink>
          <a href="#why-zevo" className="navbar__link">About</a>
        </div>

        {/* Auth */}
        <div className="navbar__auth">
          {user ? (
            <div className="navbar__user" onClick={() => setDropdownOpen(o => !o)}>
              <div className="navbar__avatar">
                {user.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <span className="navbar__username">{user.name}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" style={{ color: 'var(--muted)' }}>
                <path d="M2 4l4 4 4-4"/>
              </svg>
              {dropdownOpen && (
                <div className="navbar__dropdown">
                  <Link to="/dashboard" className="navbar__dropdown-item" onClick={() => setDropdownOpen(false)}>
                    Dashboard
                  </Link>
                  <Link to="/cars" className="navbar__dropdown-item" onClick={() => setDropdownOpen(false)}>
                    Browse Cars
                  </Link>
                  <div className="navbar__dropdown-divider" />
                  <button className="navbar__dropdown-item navbar__dropdown-item--danger" onClick={handleLogout}>
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Sign in</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Get started</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className={menuOpen ? 'open' : ''} />
          <span className={menuOpen ? 'open' : ''} />
          <span className={menuOpen ? 'open' : ''} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="navbar__mobile-menu">
          <NavLink to="/cars" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>Cars</NavLink>
          <NavLink to="/cars" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>Locations</NavLink>
          <a href="#why-zevo" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>About</a>
          <div className="navbar__mobile-divider" />
          {user ? (
            <>
              <Link to="/dashboard" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>Dashboard</Link>
              <button className="navbar__mobile-link" style={{ color: 'var(--danger)' }} onClick={() => { logout(); setMenuOpen(false); }}>Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>Sign in</Link>
              <Link to="/register" className="btn btn-primary btn-full" onClick={() => setMenuOpen(false)}>Get started</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
