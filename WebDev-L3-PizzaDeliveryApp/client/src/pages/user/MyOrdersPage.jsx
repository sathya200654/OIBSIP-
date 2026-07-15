import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { useSocket } from '../../context/SocketContext';
import OrderTracker from '../../components/order/OrderTracker';

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const socket = useSocket();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get('/orders/my-orders');
        setOrders(response.data);
      } catch (error) {
        console.error('Failed to load orders', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  useEffect(() => {
    if (!socket) return;

    // Listen for real-time order status updates
    socket.on('orderStatusUpdated', (data) => {
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order._id === data.orderId 
            ? { ...order, status: data.status, statusHistory: data.statusHistory } 
            : order
        )
      );
    });

    return () => {
      socket.off('orderStatusUpdated');
    };
  }, [socket]);

  if (loading) return <div style={{ textAlign: 'center', padding: '40px' }}>Loading orders...</div>;

  return (
    <div className="page-wrapper container animate-fade-in" style={{ padding: '40px 24px', maxWidth: '1000px' }}>
      <h2 style={{ marginBottom: '32px' }}>My Orders</h2>

      {orders.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {orders.map(order => (
            <div key={order._id} className="glass-card animate-slide-up" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Order #{order._id.substring(order._id.length - 6).toUpperCase()}</h3>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                  ₹{order.totalAmount}
                </div>
              </div>

              {/* Order Tracker visualizer */}
              <OrderTracker currentStatus={order.status} history={order.statusHistory} />

              <div style={{ marginTop: '32px', borderTop: '1px solid var(--border-light)', paddingTop: '24px' }}>
                <h4 style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>Items</h4>
                {order.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px', minWidth: '40px', textAlign: 'center', fontWeight: 600 }}>
                      {item.quantity}x
                    </div>
                    <div>
                      <p style={{ fontWeight: 500 }}>Custom Pizza</p>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        {item.base.name}, {item.sauce.name}, {item.cheese.name}
                        {item.vegetables.length > 0 && `, ${item.vegetables.map(v => v.name).join(', ')}`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;
