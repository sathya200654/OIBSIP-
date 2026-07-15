import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import authService from '../../services/authService';
import { CheckCircle, XCircle } from 'lucide-react';

const VerifyEmailPage = () => {
  const { token } = useParams();
  const [status, setStatus] = useState('verifying'); // verifying, success, error

  useEffect(() => {
    const verify = async () => {
      try {
        await authService.verifyEmail(token);
        setStatus('success');
      } catch (error) {
        setStatus('error');
      }
    };
    verify();
  }, [token]);

  return (
    <div className="page-wrapper animate-fade-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-card animate-slide-up" style={{ width: '100%', maxWidth: '400px', padding: '40px', textAlign: 'center' }}>
        
        {status === 'verifying' && (
          <div>
            <h2 style={{ marginBottom: '16px' }}>Verifying Email...</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Please wait while we verify your link.</p>
          </div>
        )}

        {status === 'success' && (
          <div>
            <CheckCircle color="var(--success)" size={64} style={{ marginBottom: '24px' }} />
            <h2 style={{ marginBottom: '16px' }}>Email Verified!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
              Your account is now active. You can sign in to order pizza.
            </p>
            <Link to="/login" className="btn btn-primary" style={{ width: '100%' }}>Go to Login</Link>
          </div>
        )}

        {status === 'error' && (
          <div>
            <XCircle color="var(--error)" size={64} style={{ marginBottom: '24px' }} />
            <h2 style={{ marginBottom: '16px' }}>Verification Failed</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
              The verification link is invalid or has expired.
            </p>
            <Link to="/register" className="btn btn-secondary" style={{ width: '100%' }}>Sign up again</Link>
          </div>
        )}

      </div>
    </div>
  );
};

export default VerifyEmailPage;
