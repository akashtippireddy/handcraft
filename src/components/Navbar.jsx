import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onCartClick }) => {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { isAuthenticated, user, logout, userType } = useAuth();
  const isAdmin = userType === 'admin';

  const navLinks = isAdmin
    ? [{ to: '/admin', label: 'Admin Dashboard', icon: 'Panel', end: true }]
    : [
        { to: '/', label: 'Home', icon: 'Home', end: true },
        { to: '/products', label: 'Products', icon: 'Shop' },
        { to: '/artisans', label: 'Artisans', icon: 'Team' },
        { to: '/about', label: 'About Us', icon: 'Info' },
        { to: '/contact', label: 'Contact', icon: 'Call' }
      ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => navigate('/')}>
          <img src="/hastakarya-logo.svg" alt="HASTAKARYA Logo" className="logo-image" />
          <h1 className="logo-text">HASTAKARYA</h1>
        </div>

        <div className="navbar-links">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon">{link.icon}</span> {link.label}
            </NavLink>
          ))}
        </div>

        <div className="navbar-actions">
          <button className="icon-button search-btn">
            <span>Search</span>
          </button>

          {isAuthenticated ? (
            <div className="user-menu">
              <button className="icon-button user-btn">
                <span>User</span>
              </button>
              <div className="user-dropdown">
                <div className="user-info">
                  <strong>{user?.name || 'User'}</strong>
                  <small>{user?.email}</small>
                </div>
                <button onClick={logout} className="dropdown-item">Logout</button>
              </div>
            </div>
          ) : (
            <button className="icon-button login-btn" onClick={() => navigate('/')}>
              <span>Login</span>
            </button>
          )}

          {!isAdmin && (
            <button className="icon-button cart-btn" onClick={onCartClick}>
              <span>Cart</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
