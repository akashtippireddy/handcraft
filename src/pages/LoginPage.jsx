import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/LoginPage.css';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    artisanId: '',
    adminUsername: '',
    adminCode: '',
    consultantId: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState('customer');
  const { login } = useAuth();
  const navigate = useNavigate();

  const roles = [
    {
      id: 'admin',
      name: 'Admin',
      description: 'Manage platform content, monitor transactions, and resolve issues.'
    },
    {
      id: 'artisan',
      name: 'Artisan',
      description: 'Create and update product listings, manage orders, and communicate with customers.'
    },
    {
      id: 'customer',
      name: 'Customer',
      description: 'Explore and purchase handcrafted items, provide reviews, and participate in promotions.'
    },
    {
      id: 'consultant',
      name: 'Cultural Consultant',
      description: 'Ensure that the content accurately represents the traditional crafts and heritage.'
    }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login({
      name: formData.email?.split('@')[0] || formData.artisanId || formData.adminUsername || formData.consultantId,
      email: formData.email,
      password: formData.password
    }, selectedRole);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Left Section - Form */}
        <div className="login-left">
          {/* Logo */}
          <div className="login-logo">
            <img src="/hastakarya-logo.svg" alt="HASTAKARYA" className="logo-image" />
          </div>

          {/* Heading */}
          <h1 className="login-heading">HASTAKARYA</h1>
          <p className="login-subheading">MADE BY HAND</p>

          {/* Role Selection Tabs */}
          <div className="role-tabs">
            {roles.map(role => (
              <button
                key={role.id}
                type="button"
                className={`role-tab ${selectedRole === role.id ? 'active' : ''}`}
                onClick={() => setSelectedRole(role.id)}
                title={role.description}
              >
                {role.name}
              </button>
            ))}
          </div>

          {/* Role Description */}
          <p className="role-description">
            {roles.find(r => r.id === selectedRole)?.description}
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="login-form">
            {/* Customer & Consultant - Email */}
            {(selectedRole === 'customer' || selectedRole === 'consultant') && (
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="form-input"
                  required
                />
              </div>
            )}

            {/* Artisan - Artisan ID */}
            {selectedRole === 'artisan' && (
              <div className="form-group">
                <label htmlFor="artisanId" className="form-label">Artisan ID</label>
                <input
                  type="text"
                  id="artisanId"
                  name="artisanId"
                  value={formData.artisanId}
                  onChange={handleChange}
                  placeholder="Enter your artisan ID"
                  className="form-input"
                  required
                />
              </div>
            )}

            {/* Admin - Username */}
            {selectedRole === 'admin' && (
              <div className="form-group">
                <label htmlFor="adminUsername" className="form-label">Admin Username</label>
                <input
                  type="text"
                  id="adminUsername"
                  name="adminUsername"
                  value={formData.adminUsername}
                  onChange={handleChange}
                  placeholder="Enter admin username"
                  className="form-input"
                  required
                />
              </div>
            )}

            {/* Consultant - Consultant ID */}
            {selectedRole === 'consultant' && (
              <div className="form-group">
                <label htmlFor="consultantId" className="form-label">Consultant ID</label>
                <input
                  type="text"
                  id="consultantId"
                  name="consultantId"
                  value={formData.consultantId}
                  onChange={handleChange}
                  placeholder="Enter consultant ID"
                  className="form-input"
                  required
                />
              </div>
            )}

            {/* Password Input */}
            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="form-input"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="form-checkbox"
                />
                <span>Remember me</span>
              </label>
              <button type="button" className="forgot-link" onClick={() => navigate('/forgot-password')}>
                Forgot password?
              </button>
            </div>

            {/* Login Button */}
            <button type="submit" className="btn-login">
              Login as {roles.find(r => r.id === selectedRole)?.name}
            </button>

            {/* Create Account Button */}
            <button type="button" className="btn-signup" onClick={() => navigate('/create-account')}>
              Create account
            </button>
          </form>

          {/* Privacy Text */}
          <p className="privacy-text">
            By sign up you agree to our terms and that you have read our data policy
          </p>
        </div>

        {/* Right Section - Image */}
        <div className="login-right">
          <div className="image-container">
            <img
              src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&q=80"
              alt="Tribal Artisan"
              className="login-image"
            />
            <div className="image-overlay"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
