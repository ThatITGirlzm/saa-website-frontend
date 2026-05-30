// src/components/layout/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const navigate  = useNavigate();
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [dropOpen,  setDropOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/about',     label: 'About' },
    { to: '/our-work',  label: 'Our Work' },
    { to: '/members',   label: 'Members' },
    { to: '/news',      label: 'News' },
    { to: '/resources', label: 'Resources' },
    { to: '/contact',   label: 'Contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Brand */}
        <Link to="/" className="navbar__brand" onClick={() => setMenuOpen(false)}>
          <div className="navbar__logo">SAA</div>
          <div className="navbar__title">
            <span className="navbar__title-main">Southern Africa Alliance</span>
            <span className="navbar__title-sub">Carbon Markets &amp; Climate Finance</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="navbar__links hide-mobile">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Auth area */}
        <div className="navbar__auth hide-mobile">
          {isAuthenticated ? (
            <div className="navbar__user" onClick={() => setDropOpen(v => !v)}>
              <div className="navbar__avatar">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </div>
              <span className="navbar__user-name">{user?.firstName}</span>
              <span className="navbar__caret">▾</span>
              {dropOpen && (
                <div className="navbar__dropdown">
                  <Link to="/dashboard"  className="navbar__drop-item" onClick={() => setDropOpen(false)}>Dashboard</Link>
                  <Link to="/profile"    className="navbar__drop-item" onClick={() => setDropOpen(false)}>My Profile</Link>
                  {isAdmin && (
                    <Link to="/admin"    className="navbar__drop-item" onClick={() => setDropOpen(false)}>Admin Panel</Link>
                  )}
                  <hr className="navbar__drop-divider" />
                  <button className="navbar__drop-item navbar__drop-logout" onClick={handleLogout}>
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login"    className="btn btn-ghost btn-sm">Sign In</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Join Portal</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="navbar__hamburger show-mobile" onClick={() => setMenuOpen(v => !v)} aria-label="Menu">
          <span className={`hamburger-icon ${menuOpen ? 'open' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="navbar__mobile-menu">
          {navLinks.map(({ to, label }) => (
            <NavLink key={to} to={to} className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>
              {label}
            </NavLink>
          ))}
          <div className="navbar__mobile-auth">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="btn btn-secondary btn-full" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                <button className="btn btn-outline btn-full" onClick={() => { handleLogout(); setMenuOpen(false); }}>Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/login"    className="btn btn-outline btn-full" onClick={() => setMenuOpen(false)}>Sign In</Link>
                <Link to="/register" className="btn btn-primary btn-full" onClick={() => setMenuOpen(false)}>Join Portal</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
