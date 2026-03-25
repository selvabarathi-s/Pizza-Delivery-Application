import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Customizer from './pages/Customizer';
import Cart from './pages/Cart';
import Dashboard from './pages/Dashboard';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard';
import Home from './pages/Home';

function App() {
  const { user, loading, logout } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  return (
    <Router>
      <div className="app-container">
        <nav className="navbar glassmorphism-nav">
          <div className="logo"><Link to="/">PizzaDelivery</Link></div>
          <div className="nav-links">
            <Link to="/">Home</Link>
            {user ? (
              <>
                <Link to="/customizer">Customize</Link>
                <Link to="/cart">Cart</Link>
                <Link to="/dashboard">Dashboard</Link>
                {user.role === 'admin' && <Link to="/admin" style={{color:'var(--primary-color)'}}>Admin</Link>}
                <button className="btn-secondary" onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary">Login</Link>
                <Link to="/register" className="btn-primary">Sign Up</Link>
              </>
            )}
          </div>
        </nav>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
          <Route path="/customizer" element={user ? <Customizer /> : <Navigate to="/login" />} />
          <Route path="/cart" element={user ? <Cart /> : <Navigate to="/login" />} />
          <Route path="/checkout" element={user ? <Checkout /> : <Navigate to="/login" />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/admin" element={user && user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
