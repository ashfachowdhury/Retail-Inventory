import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { currentUser, userData, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!currentUser) return null;

  return (
    <nav className="navbar">
      <h3>ShopStock v1.0</h3>
      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/inventory">Inventory</Link>
        <Link to="/orders">Orders</Link>
        {userData?.role === 'admin' && <Link to="/users">Users</Link>}
        <span style={{fontSize: '0.8rem', opacity: 0.7}}>{currentUser.email} ({userData?.role})</span>
        <button onClick={handleLogout} className="delete" style={{padding: '5px 10px'}}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;