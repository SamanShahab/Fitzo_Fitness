import React, { useState } from 'react';
import axios from 'axios';
import './AuthModal.css';

// Base URL for backend API
const API_BASE_URL = 'http://localhost:5000/api/auth';

const AuthModal = ({ type, onClose, onSuccess, onSwitch }) => {
  const [formType, setFormType] = useState(type);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Login form state
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  
  // Register form state
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Handle login form input change
  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  // Handle register form input change
  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
  };

  // Handle login submission
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API_BASE_URL}/login`, loginData);
      
      if (response.data.success) {
        localStorage.setItem('isNewUser', 'false');
        onSuccess(
          response.data.user,
          { accessToken: response.data.token }
        );
      } else {
        setError(response.data.error || 'Login failed');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle register submission
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Password validation
    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (registerData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/register`, {
        name: registerData.name,
        email: registerData.email,
        password: registerData.password,
        confirmPassword: registerData.confirmPassword
      });

      if (response.data.success) {
        localStorage.setItem('isNewUser', 'true');
        onSuccess(
          response.data.user,
          { accessToken: response.data.token }
        );
      } else {
        setError(response.data.error || 'Registration failed');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Google authentication
  const handleGoogleAuth = () => {
    window.location.href = `${API_BASE_URL}/google`;
  };

  // Switch between login and register
  const switchForm = (type) => {
    setFormType(type);
    setError('');
    onSwitch(type);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="close" onClick={onClose}>✕</div>

        {formType === 'login' ? (
          <div className="login-form">
            <h2>Login</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleLoginSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={loginData.email}
                onChange={handleLoginChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={loginData.password}
                onChange={handleLoginChange}
                required
              />
              <button type="submit" className="main-btn" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
            <button className="google-btn" onClick={handleGoogleAuth} disabled={loading}>
              Continue with Google
            </button>
            <div className="switch">
              Don't have an account? 
              <a onClick={() => switchForm('register')}>Sign up</a>
            </div>
          </div>
        ) : (
          <div className="register-form">
            <h2>Register</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleRegisterSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={registerData.name}
                onChange={handleRegisterChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={registerData.email}
                onChange={handleRegisterChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={registerData.password}
                onChange={handleRegisterChange}
                required
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={registerData.confirmPassword}
                onChange={handleRegisterChange}
                required
              />
              <button type="submit" className="main-btn" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
            <button className="google-btn" onClick={handleGoogleAuth} disabled={loading}>
              Continue with Google
            </button>
            <div className="switch">
              Already have an account? 
              <a onClick={() => switchForm('login')}>Login</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
