import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { useSocket } from '../../context/SocketContext';
import { toast } from 'react-hot-toast';

const OrderManagementPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const socket = useSocket();

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data);
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    if (!socket) return;

    // Listen for new orders placed by users
    socket.on('newOrder', (order) => {
      setOrders(prev => [order, ...prev]);
      toast.success('New order received! 🍕');
    });

    return () => {
      socket.off('newOrder');
    };
  }, [socket]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status: newStatus });
      toast.success('Order status updated');
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const statuses = ['Order Received', 'In Kitchen', 'Sent to Delivery', 'Delivered'];

  if (loading) return <div style={{ textAlign: 'center', padding: '40px' }}>Loading orders...</div>;

  return (
    <div className="page-wrapper container animate-fade-in" style={{ padding: '40px 24px', maxWidth: '1200px' }}>
      <h2 style={{ marginBottom: '32px' }}>Order Management</h2>

      <div className="glass-card" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.3)' }}>
              <th style={{ padding: '16px', borderBottom: '1px solid var(--border-light)' }}>Order ID</th>
              <th style={{ padding: '16px', borderBottom: '1px solid var(--border-light)' }}>Customer</th>
              <th style={{ padding: '16px', borderBottom: '1px solid var(--border-light)' }}>Date/Time</th>
              <th style={{ padding: '16px', borderBottom: '1px solid var(--border-light)' }}>Items</th>
              <th style={{ padding: '16px', borderBottom: '1px solid var(--border-light)' }}>Total</th>
              <th style={{ padding: '16px', borderBottom: '1px solid var(--border-light)' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '16px', fontFamily: 'monospace', color: 'var(--text-secondary)' }}>
                  {order._id.substring(order._id.length - 8)}
                </td>
                <td style={{ padding: '16px' }}>
                  <div style={{ fontWeight: 600 }}>{order.user?.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{order.user?.email}</div>
                </td>
                <td style={{ padding: '16px', color: 'var(--text-secondary)' }}>
                  {new Date(order.createdAt).toLocaleString()}
                </td>
                <td style={{ padding: '16px' }}>
                  <div style={{ fontSize: '0.9rem' }}>
                    {order.items.map((item, idx) => (
                      <div key={idx} style={{ marginBottom: '4px' }}>
                        {item.quantity}x Custom Pizza
                      </div>
                    ))}
                  </div>
                </td>
                <td style={{ padding: '16px', fontWeight: 600, color: 'var(--accent-secondary)' }}>
                  ₹{order.totalAmount}
                </td>
                <td style={{ padding: '16px' }}>
                  <select 
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className="input-field"
                    style={{ 
                      padding: '8px', 
                      background: order.status === 'Delivered' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(0,0,0,0.3)',
                      color: order.status === 'Delivered' ? 'var(--success)' : 'var(--text-primary)',
                      border: '1px solid var(--border-light)',
                      borderRadius: '8px'
                    }}
                  >
                    {statuses.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderManagementPage;
