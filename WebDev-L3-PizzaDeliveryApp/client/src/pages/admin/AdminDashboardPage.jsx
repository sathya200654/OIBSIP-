import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { TrendingUp, Package, Clock, Users, ArrowRight } from 'lucide-react';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/dashboard');
        setStats(response.data);
      } catch (error) {
        console.error('Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div style={{ textAlign: 'center', padding: '40px' }}>Loading admin dashboard...</div>;

  return (
    <div className="page-wrapper container animate-fade-in" style={{ padding: '40px 24px' }}>
      <h2 style={{ marginBottom: '32px' }}>Admin Overview</h2>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        
        <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ background: 'rgba(34, 197, 94, 0.1)', padding: '16px', borderRadius: '12px' }}>
            <TrendingUp color="var(--success)" size={32} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Total Revenue</p>
            <h3 style={{ fontSize: '1.8rem' }}>₹{stats.totalRevenue.toLocaleString()}</h3>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '16px', borderRadius: '12px' }}>
            <Clock color="#3b82f6" size={32} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Active Orders</p>
            <h3 style={{ fontSize: '1.8rem' }}>{stats.activeOrders}</h3>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', border: stats.lowStockCount > 0 ? '1px solid var(--error)' : '1px solid var(--border-light)' }}>
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '16px', borderRadius: '12px' }}>
            <Package color="var(--error)" size={32} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Low Stock Items</p>
            <h3 style={{ fontSize: '1.8rem', color: stats.lowStockCount > 0 ? 'var(--error)' : '#fff' }}>{stats.lowStockCount}</h3>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ background: 'rgba(168, 85, 247, 0.1)', padding: '16px', borderRadius: '12px' }}>
            <Users color="#a855f7" size={32} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Registered Users</p>
            <h3 style={{ fontSize: '1.8rem' }}>{stats.totalUsers}</h3>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <h3 style={{ marginBottom: '24px' }}>Quick Management</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        
        <div className="glass-card" style={{ padding: '32px' }}>
          <h3 style={{ marginBottom: '16px' }}>Inventory Management</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Update stock quantities, adjust low-stock thresholds, and manage pizza ingredients.
          </p>
          <Link to="/admin/inventory" className="btn btn-primary" style={{ width: '100%', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', boxShadow: 'none' }}>
            Manage Inventory <ArrowRight size={18} />
          </Link>
        </div>

        <div className="glass-card" style={{ padding: '32px' }}>
          <h3 style={{ marginBottom: '16px' }}>Live Orders</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Track incoming orders, update kitchen status, and dispatch for delivery.
          </p>
          <Link to="/admin/orders" className="btn btn-primary" style={{ width: '100%', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', boxShadow: 'none' }}>
            Manage Orders <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboardPage;
