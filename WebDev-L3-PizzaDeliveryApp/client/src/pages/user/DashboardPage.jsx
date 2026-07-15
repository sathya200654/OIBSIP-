import React from 'react';
import { Link } from 'react-router-dom';
import { Pizza, Clock, ArrowRight } from 'lucide-react';

const DashboardPage = () => {
  return (
    <div className="page-wrapper animate-fade-in container" style={{ padding: '40px 24px' }}>
      <div className="glass-card" style={{ padding: '60px 40px', marginBottom: '40px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '600px' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>Craft Your Perfect <span style={{ color: 'var(--accent-primary)' }}>Slice</span></h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: 1.6 }}>
            Premium ingredients, endless combinations. Build the exact pizza you're craving right now.
          </p>
          <Link to="/build-pizza" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
            Start Building <ArrowRight size={20} />
          </Link>
        </div>
        
        {/* Background decorative elements */}
        <div style={{ position: 'absolute', right: '-50px', top: '50%', transform: 'translateY(-50%)', opacity: 0.1, zIndex: 1 }}>
          <Pizza size={400} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ background: 'rgba(255, 107, 53, 0.1)', padding: '16px', borderRadius: '50%', marginBottom: '16px' }}>
            <Pizza color="var(--accent-primary)" size={32} />
          </div>
          <h3>Fresh Bases</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>From classic thin crust to cheese burst, baked fresh daily.</p>
        </div>
        
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ background: 'rgba(34, 197, 94, 0.1)', padding: '16px', borderRadius: '50%', marginBottom: '16px' }}>
            <Clock color="var(--success)" size={32} />
          </div>
          <h3>Real-time Tracking</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Watch your order move from our kitchen to your doorstep.</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
