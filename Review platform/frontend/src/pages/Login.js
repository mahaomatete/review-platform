// src/pages/Login.js
import React, { useState } from 'react';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate('/'); // Redirect to home after success
    } catch (err) {
      let message = 'Authentication failed. ';
      if (err.code === 'auth/invalid-email') {
        message += 'Invalid email format.';
      } else if (err.code === 'auth/user-not-found') {
        message += 'No account found with this email.';
      } else if (err.code === 'auth/wrong-password') {
        message += 'Incorrect password.';
      } else if (err.code === 'auth/email-already-in-use') {
        message += 'Email already registered.';
      } else {
        message += 'Please try again.';
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card shadow-lg" style={{ maxWidth: '500px', width: '90%' }}>
        <div className="card-header bg-primary text-white text-center py-4">
          <h2 className="mb-0 fw-bold">
            {isLogin ? 'Welcome Back!' : 'Create Account'}
          </h2>
          <p className="mb-0 opacity-75">
            {isLogin ? 'Sign in to your account' : 'Join Review Platform today'}
          </p>
        </div>
        <div className="card-body p-4">
          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              {error}
              <button
                type="button"
                className="btn-close"
                onClick={() => setError('')}
              ></button>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="form-label fw-semibold">Email address</label>
              <input
                type="email"
                className="form-control form-control-lg"
                id="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="form-label fw-semibold">Password</label>
              <input
                type="password"
                className="form-control form-control-lg"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength="6"
                required
              />
              <div className="form-text">Minimum 6 characters</div>
            </div>

            <div className="d-grid">
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Processing...
                  </>
                ) : isLogin ? (
                  'Sign In'
                ) : (
                  'Create Account'
                )}
              </button>
            </div>
          </form>

          <div className="text-center mt-4">
            <button
              type="button"
              className="btn btn-link text-decoration-none"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? (
                <span>
                  Don't have an account? <strong>Sign Up</strong>
                </span>
              ) : (
                <span>
                  Already have an account? <strong>Sign In</strong>
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}