import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-hot-toast';

const InventoryPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchInventory = async () => {
    try {
      const response = await api.get('/inventory');
      setItems(response.data);
    } catch (error) {
      toast.error('Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleUpdateStock = async (id, currentQty) => {
    const newQty = prompt('Enter new stock quantity:', currentQty);
    if (newQty !== null && !isNaN(newQty)) {
      try {
        await api.put(`/inventory/${id}`, { quantity: Number(newQty) });
        toast.success('Stock updated');
        fetchInventory();
      } catch (error) {
        toast.error('Failed to update stock');
      }
    }
  };

  const handleUpdateThreshold = async (id, currentThreshold) => {
    const newThresh = prompt('Enter new low-stock threshold:', currentThreshold);
    if (newThresh !== null && !isNaN(newThresh)) {
      try {
        await api.put(`/inventory/${id}/threshold`, { threshold: Number(newThresh) });
        toast.success('Threshold updated');
        fetchInventory();
      } catch (error) {
        toast.error('Failed to update threshold');
      }
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '40px' }}>Loading inventory...</div>;

  const categories = ['base', 'sauce', 'cheese', 'vegetable'];

  return (
    <div className="page-wrapper container animate-fade-in" style={{ padding: '40px 24px' }}>
      <h2 style={{ marginBottom: '32px' }}>Inventory Management</h2>

      {categories.map(category => {
        const categoryItems = items.filter(item => item.category === category);
        if (categoryItems.length === 0) return null;

        return (
          <div key={category} style={{ marginBottom: '40px' }}>
            <h3 style={{ marginBottom: '16px', textTransform: 'capitalize', color: 'var(--accent-secondary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
              {category}s
            </h3>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: 'rgba(0,0,0,0.3)' }}>
                    <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)' }}>Item</th>
                    <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)' }}>Price</th>
                    <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)' }}>Stock Qty</th>
                    <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)' }}>Alert Threshold</th>
                    <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryItems.map(item => {
                    const isLowStock = item.quantity <= item.threshold;
                    return (
                      <tr key={item._id} style={{ 
                        borderBottom: '1px solid var(--border-light)',
                        background: isLowStock ? 'rgba(239, 68, 68, 0.05)' : 'transparent'
                      }}>
                        <td style={{ padding: '16px' }}>
                          <span style={{ marginRight: '8px' }}>{item.image}</span>
                          {item.name}
                        </td>
                        <td style={{ padding: '16px' }}>₹{item.price}</td>
                        <td style={{ padding: '16px' }}>
                          <span style={{ 
                            padding: '4px 8px', borderRadius: '4px', fontWeight: 600,
                            background: isLowStock ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.1)',
                            color: isLowStock ? 'var(--error)' : 'var(--success)'
                          }}>
                            {item.quantity}
                          </span>
                        </td>
                        <td style={{ padding: '16px', color: 'var(--text-secondary)' }}>{item.threshold}</td>
                        <td style={{ padding: '16px', textAlign: 'right' }}>
                          <button 
                            onClick={() => handleUpdateStock(item._id, item.quantity)}
                            className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem', marginRight: '8px' }}>
                            Edit Qty
                          </button>
                          <button 
                            onClick={() => handleUpdateThreshold(item._id, item.threshold)}
                            className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
                            Edit Threshold
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default InventoryPage;
