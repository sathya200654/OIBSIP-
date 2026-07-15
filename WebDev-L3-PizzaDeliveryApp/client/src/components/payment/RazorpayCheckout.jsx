import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../../services/api';

const loadScript = (src) => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const RazorpayCheckout = ({ amount, items }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlePayment = async () => {
    setLoading(true);
    
    // 1. Load Razorpay script
    const res = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
    if (!res) {
      toast.error('Razorpay SDK failed to load. Are you online?');
      setLoading(false);
      return;
    }

    try {
      // 2. Create Order on Backend
      const { data: order } = await api.post('/payment/create-order', { amount });

      // 3. Initialize Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'PEETZA',
        description: 'Pizza Order Payment',
        order_id: order.id,
        handler: async function (response) {
          try {
            // 4. Verify payment signature on backend
            const verifyRes = await api.post('/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (verifyRes.data.verified) {
              // 5. Place the actual order in DB
              await api.post('/orders', {
                items,
                totalAmount: amount,
                paymentId: response.razorpay_payment_id,
                razorpayOrderId: response.razorpay_order_id,
                razorpaySignature: response.razorpay_signature,
              });

              toast.success('Payment successful! Order placed. 🍕');
              localStorage.removeItem('currentOrder');
              navigate('/my-orders');
            }
          } catch (err) {
            console.error(err);
            toast.error('Payment verification failed. Please contact support.');
          }
        },
        prefill: {
          name: 'PEETZA Customer',
          email: 'customer@example.com',
          contact: '9999999999',
        },
        theme: {
          color: '#ff6b35',
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
      
    } catch (error) {
      console.error(error);
      toast.error('Could not initiate payment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={handlePayment} 
      className="btn btn-primary" 
      style={{ width: '100%', fontSize: '1.2rem', padding: '16px' }}
      disabled={loading}
    >
      {loading ? 'Processing...' : `Pay ₹${amount} with Razorpay`}
    </button>
  );
};

export default RazorpayCheckout;
