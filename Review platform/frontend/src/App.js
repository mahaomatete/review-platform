// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';

// Pages
import Home from './pages/Home';
import MovieSearch from './pages/MovieSearch';
import RestaurantSearch from './pages/RestaurantSearch';
import MyReviews from './pages/MyReviews';
import ItemDetail from './pages/ItemDetail';
import Login from './pages/Login';

// Logout Button Component
function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="btn btn-sm btn-outline-light"
    >
      Logout
    </button>
  );
}

// Main App Component
function AppContent() {
  return (
    <BrowserRouter>
      <AuthChecker />
    </BrowserRouter>
  );
}

// Auth Checker Component
function AuthChecker() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return <MainApp user={user} />;
}

// Main App with Navbar and Routes
function MainApp({ user }) {
  return (
    <>
      <nav className="navbar navbar-dark bg-primary mb-4">
        <div className="container d-flex justify-content-between align-items-center">
          <Link className="navbar-brand" to="/">Review Platform</Link>
          <div className="d-flex align-items-center">
            <div className="navbar-nav me-3">
              <Link className="nav-link text-white" to="/movies">Movies</Link>
              <Link className="nav-link text-white" to="/restaurants">Restaurants</Link>
              <Link className="nav-link text-white" to="/my-reviews">My Reviews</Link>
            </div>
            <LogoutButton />
          </div>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<MovieSearch />} />
          <Route path="/restaurants" element={<RestaurantSearch />} />
          <Route path="/my-reviews" element={<MyReviews />} />
          <Route path="/item/:type/:id" element={<ItemDetail />} />
        </Routes>
      </div>
    </>
  );
}

export default AppContent;