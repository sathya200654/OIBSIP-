import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { ShieldCheck } from 'lucide-react';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { adminLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await adminLogin({ email, password });
      toast.success('Admin access granted.');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Access denied');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper animate-fade-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-card animate-slide-up" style={{ width: '100%', maxWidth: '400px', padding: '40px', textAlign: 'center', borderTop: '4px solid var(--accent-secondary)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <div style={{ background: 'rgba(255, 179, 71, 0.1)', padding: '16px', borderRadius: '50%' }}>
            <ShieldCheck color="var(--accent-secondary)" size={48} />
          </div>
        </div>
        
        <h2 style={{ marginBottom: '8px' }}>Admin Portal</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Authorized personnel only</p>

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <div className="input-group">
            <label htmlFor="email">Admin Email</label>
            <input 
              type="email" id="email" className="input-field" 
              placeholder="admin@peetza.com" value={email} onChange={(e) => setEmail(e.target.value)} required 
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" id="password" className="input-field" 
              placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required 
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px', background: 'var(--accent-secondary)', color: '#000' }} disabled={loading}>
            {loading ? 'Authenticating...' : 'Secure Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginPage;
