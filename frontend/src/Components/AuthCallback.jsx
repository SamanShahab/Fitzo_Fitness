import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Extract tokens from URL
    const params = new URLSearchParams(window.location.search);
    const accessToken = params.get('accessToken');
    const userId = params.get('userId');
    const name = params.get('name');
    const email = params.get('email');
    const role = params.get('role');

    if (accessToken) {
      // Store tokens and user data
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('currentUser', JSON.stringify({
        id: userId,
        name: decodeURIComponent(name || ''),
        email,
        role: role || 'user'
      }));

      // Redirect to dashboard
      if (role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/fitness-profile');
      }
    } else {
      // Handle error
      navigate('/?error=auth_failed');
    }
  }, [navigate]);

  return (
    <div className="auth-callback">
      <h2>Completing authentication...</h2>
      <p>Please wait while we log you in.</p>
    </div>
  );
};

export default AuthCallback;
