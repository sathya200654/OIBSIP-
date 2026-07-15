import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RazorpayCheckout from '../../components/payment/RazorpayCheckout';
import { ArrowLeft } from 'lucide-react';

const OrderSummaryPage = () => {
  const [orderData, setOrderData] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem('currentOrder');
    if (data) {
      setOrderData(JSON.parse(data));
    } else {
      navigate('/build-pizza');
    }
  }, [navigate]);

  if (!orderData) return null;

  const itemTotal = orderData.itemTotal;
  const subtotal = itemTotal * quantity;
  const tax = Math.round(subtotal * 0.05); // 5% tax
  const totalAmount = subtotal + tax;

  // Format items array for the backend API
  const formattedItems = [{
    base: { name: orderData.base.name, price: orderData.base.price, inventoryId: orderData.base._id },
    sauce: { name: orderData.sauce.name, price: orderData.sauce.price, inventoryId: orderData.sauce._id },
    cheese: { name: orderData.cheese.name, price: orderData.cheese.price, inventoryId: orderData.cheese._id },
    vegetables: orderData.vegetables.map(v => ({ name: v.name, price: v.price, inventoryId: v._id })),
    quantity: quantity,
    itemTotal: itemTotal
  }];

  return (
    <div className="page-wrapper container animate-fade-in" style={{ padding: '40px 24px', maxWidth: '800px' }}>
      <button className="btn btn-secondary" onClick={() => navigate('/build-pizza')} style={{ padding: '8px 16px', marginBottom: '24px' }}>
        <ArrowLeft size={18} /> Edit Pizza
      </button>

      <div className="glass-card" style={{ padding: '40px' }}>
        <h2 style={{ marginBottom: '32px', textAlign: 'center' }}>Order Summary</h2>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '24px', marginBottom: '24px' }}>
          <div>
            <h3 style={{ marginBottom: '16px', color: 'var(--accent-secondary)' }}>Custom Pizza</h3>
            <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Base:</strong> {orderData.base.name} (₹{orderData.base.price})</li>
              <li><strong>Sauce:</strong> {orderData.sauce.name} (₹{orderData.sauce.price})</li>
              <li><strong>Cheese:</strong> {orderData.cheese.name} (₹{orderData.cheese.price})</li>
              {orderData.vegetables.length > 0 && (
                <li><strong>Veggies:</strong> {orderData.vegetables.map(v => v.name).join(', ')}</li>
              )}
            </ul>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>₹{itemTotal}</div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <span style={{ fontWeight: 600 }}>Quantity</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: '8px' }}>
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ background: 'transparent', color: '#fff', fontSize: '1.2rem', width: '30px' }}>-</button>
            <span style={{ fontWeight: 600, width: '20px', textAlign: 'center' }}>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} style={{ background: 'transparent', color: '#fff', fontSize: '1.2rem', width: '30px' }}>+</button>
          </div>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '12px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Taxes & Fees (5%)</span>
            <span>₹{tax}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-light)', paddingTop: '16px', fontSize: '1.5rem', fontWeight: 700 }}>
            <span>Total</span>
            <span style={{ color: 'var(--accent-primary)' }}>₹{totalAmount}</span>
          </div>
        </div>

        <RazorpayCheckout amount={totalAmount} items={formattedItems} />
      </div>
    </div>
  );
};

export default OrderSummaryPage;
