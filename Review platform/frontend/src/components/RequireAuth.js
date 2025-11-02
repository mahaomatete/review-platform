// src/components/RequireAuth.js
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RequireAuth = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    let userId = localStorage.getItem('reviewUserId');
    if (!userId || userId.trim() === '') {
      userId = prompt('🔒 Please enter your username to continue:');
      if (!userId || userId.trim() === '') {
        alert('Username is required to access this page.');
        navigate('/');
        return;
      }
      userId = userId.trim();
      localStorage.setItem('reviewUserId', userId);
    }
  }, [navigate]);

  const userId = localStorage.getItem('reviewUserId');
  if (!userId || userId.trim() === '') {
    return null; // or <div>Loading...</div>
  }

  return children;
};

export default RequireAuth;