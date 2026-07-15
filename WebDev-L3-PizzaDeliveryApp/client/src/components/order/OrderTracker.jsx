import React from 'react';
import { CheckCircle2, ChefHat, Bike, Home } from 'lucide-react';

const statuses = [
  { id: 'Order Received', icon: CheckCircle2, label: 'Received' },
  { id: 'In Kitchen', icon: ChefHat, label: 'In Kitchen' },
  { id: 'Sent to Delivery', icon: Bike, label: 'Out for Delivery' },
  { id: 'Delivered', icon: Home, label: 'Delivered' }
];

const OrderTracker = ({ currentStatus, history }) => {
  const currentIndex = statuses.findIndex(s => s.id === currentStatus);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', marginTop: '16px' }}>
      {/* Connecting Line background */}
      <div style={{ position: 'absolute', top: '24px', left: '10%', right: '10%', height: '4px', background: 'var(--border-light)', zIndex: 0, borderRadius: '2px' }} />
      
      {/* Active Line foreground */}
      <div style={{ 
        position: 'absolute', top: '24px', left: '10%', 
        width: `${(currentIndex / (statuses.length - 1)) * 80}%`, 
        height: '4px', background: 'var(--accent-primary)', zIndex: 0, 
        transition: 'width 0.5s ease', borderRadius: '2px' 
      }} />

      {statuses.map((status, index) => {
        const Icon = status.icon;
        const isActive = index <= currentIndex;
        const isCurrent = index === currentIndex;
        
        // Find history entry for timestamp if available
        const historyEntry = history?.find(h => h.status === status.id);
        const timeString = historyEntry ? new Date(historyEntry.changedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';

        return (
          <div key={status.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, position: 'relative', width: '25%' }}>
            
            {/* Circle with Icon */}
            <div style={{ 
              width: '48px', height: '48px', borderRadius: '50%', 
              background: isActive ? 'var(--accent-primary)' : 'var(--bg-secondary)',
              border: `2px solid ${isActive ? 'var(--accent-primary)' : 'var(--border-light)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: isCurrent ? '0 0 15px rgba(255, 107, 53, 0.5)' : 'none',
              transition: 'all 0.3s ease'
            }}>
              <Icon color={isActive ? '#fff' : 'var(--text-secondary)'} size={24} />
            </div>

            {/* Labels */}
            <div style={{ marginTop: '12px', textAlign: 'center' }}>
              <p style={{ fontWeight: 600, color: isActive ? '#fff' : 'var(--text-secondary)', fontSize: '0.9rem' }}>{status.label}</p>
              {timeString && (
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{timeString}</p>
              )}
            </div>
            
          </div>
        );
      })}
    </div>
  );
};

export default OrderTracker;
