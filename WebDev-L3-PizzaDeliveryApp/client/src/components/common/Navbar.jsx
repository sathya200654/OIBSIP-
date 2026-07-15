import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Pizza, User, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(isAdmin ? '/admin/login' : '/login');
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      height: '80px',
      background: 'rgba(15, 15, 15, 0.8)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-light)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to={isAdmin ? "/admin/dashboard" : "/dashboard"} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Pizza color="var(--accent-primary)" size={32} />
          <h1 style={{ fontSize: '1.5rem', margin: 0, letterSpacing: '1px' }}>PEETZA</h1>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          {isAuthenticated ? (
            <>
              {!isAdmin && (
                <>
                  <Link to="/build-pizza" style={{ fontWeight: 500 }}>Build Pizza</Link>
                  <Link to="/my-orders" style={{ fontWeight: 500 }}>My Orders</Link>
                </>
              )}
              {isAdmin && (
                <>
                  <Link to="/admin/inventory" style={{ fontWeight: 500 }}>Inventory</Link>
                  <Link to="/admin/orders" style={{ fontWeight: 500 }}>Orders</Link>
                </>
              )}
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginLeft: '16px', paddingLeft: '16px', borderLeft: '1px solid var(--border-light)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                  {isAdmin ? <ShieldCheck size={18} /> : <User size={18} />}
                  <span>{user?.name}</span>
                </div>
                <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">Login</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
