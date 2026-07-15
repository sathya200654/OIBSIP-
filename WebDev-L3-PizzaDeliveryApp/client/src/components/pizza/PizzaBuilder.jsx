import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { toast } from 'react-hot-toast';
import { Check, ArrowRight, ArrowLeft } from 'lucide-react';

const PizzaBuilder = () => {
  const [options, setOptions] = useState({ bases: [], sauces: [], cheeses: [], vegetables: [] });
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  
  const [selection, setSelection] = useState({
    base: null,
    sauce: null,
    cheese: null,
    vegetables: []
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const response = await api.get('/pizzas/options');
        setOptions(response.data);
      } catch (error) {
        toast.error('Failed to load pizza options');
      } finally {
        setLoading(false);
      }
    };
    fetchOptions();
  }, []);

  const handleNext = () => {
    if (step === 1 && !selection.base) return toast.error('Please select a base');
    if (step === 2 && !selection.sauce) return toast.error('Please select a sauce');
    if (step === 3 && !selection.cheese) return toast.error('Please select a cheese');
    setStep(prev => prev + 1);
  };

  const handlePrev = () => setStep(prev => prev - 1);

  const toggleVeggie = (veg) => {
    setSelection(prev => {
      const exists = prev.vegetables.find(v => v._id === veg._id);
      if (exists) {
        return { ...prev, vegetables: prev.vegetables.filter(v => v._id !== veg._id) };
      } else {
        return { ...prev, vegetables: [...prev.vegetables, veg] };
      }
    });
  };

  const calculateTotal = () => {
    let total = 0;
    if (selection.base) total += selection.base.price;
    if (selection.sauce) total += selection.sauce.price;
    if (selection.cheese) total += selection.cheese.price;
    selection.vegetables.forEach(v => total += v.price);
    return total;
  };

  const handleComplete = () => {
    // Save to localStorage or context and navigate to summary
    const orderData = {
      ...selection,
      itemTotal: calculateTotal(),
      quantity: 1
    };
    localStorage.setItem('currentOrder', JSON.stringify(orderData));
    navigate('/order-summary');
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '40px' }}>Loading fresh ingredients...</div>;

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
            {options.bases.map(base => (
              <div 
                key={base._id} 
                className={`glass-card ${selection.base?._id === base._id ? 'selected' : ''}`}
                style={{ 
                  padding: '24px', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s',
                  border: selection.base?._id === base._id ? '2px solid var(--accent-primary)' : '1px solid var(--border-light)'
                }}
                onClick={() => setSelection({ ...selection, base })}
              >
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{base.image}</div>
                <h4 style={{ marginBottom: '8px' }}>{base.name}</h4>
                <p style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>₹{base.price}</p>
              </div>
            ))}
          </div>
        );
      case 2:
        return (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
            {options.sauces.map(sauce => (
              <div 
                key={sauce._id} 
                className="glass-card"
                style={{ 
                  padding: '24px', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s',
                  border: selection.sauce?._id === sauce._id ? '2px solid var(--accent-primary)' : '1px solid var(--border-light)'
                }}
                onClick={() => setSelection({ ...selection, sauce })}
              >
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{sauce.image}</div>
                <h4 style={{ marginBottom: '8px' }}>{sauce.name}</h4>
                <p style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>₹{sauce.price}</p>
              </div>
            ))}
          </div>
        );
      case 3:
        return (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
            {options.cheeses.map(cheese => (
              <div 
                key={cheese._id} 
                className="glass-card"
                style={{ 
                  padding: '24px', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s',
                  border: selection.cheese?._id === cheese._id ? '2px solid var(--accent-primary)' : '1px solid var(--border-light)'
                }}
                onClick={() => setSelection({ ...selection, cheese })}
              >
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{cheese.image}</div>
                <h4 style={{ marginBottom: '8px' }}>{cheese.name}</h4>
                <p style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>₹{cheese.price}</p>
              </div>
            ))}
          </div>
        );
      case 4:
        return (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '16px' }}>
            {options.vegetables.map(veg => {
              const isSelected = selection.vegetables.find(v => v._id === veg._id);
              return (
                <div 
                  key={veg._id} 
                  className="glass-card"
                  style={{ 
                    padding: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px',
                    border: isSelected ? '1px solid var(--success)' : '1px solid var(--border-light)',
                    background: isSelected ? 'rgba(34, 197, 94, 0.1)' : 'var(--bg-card)'
                  }}
                  onClick={() => toggleVeggie(veg)}
                >
                  <div style={{ width: '24px', height: '24px', borderRadius: '4px', border: `1px solid ${isSelected ? 'var(--success)' : 'var(--border-light)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: isSelected ? 'var(--success)' : 'transparent' }}>
                    {isSelected && <Check size={16} color="#000" />}
                  </div>
                  <div>
                    <div style={{ fontWeight: 500 }}>{veg.image} {veg.name}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>+₹{veg.price}</div>
                  </div>
                </div>
              );
            })}
          </div>
        );
      default: return null;
    }
  };

  return (
    <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
      
      {/* Main Builder Area */}
      <div style={{ flex: '1 1 600px' }}>
        {/* Progress Stepper */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
          {[1, 2, 3, 4].map(num => (
            <div key={num} style={{ flex: 1, height: '4px', background: num <= step ? 'var(--accent-primary)' : 'var(--border-light)', borderRadius: '2px', transition: 'background 0.3s' }} />
          ))}
        </div>
        
        <h3 style={{ marginBottom: '24px', color: 'var(--accent-secondary)' }}>
          {step === 1 && '1. Choose your base'}
          {step === 2 && '2. Choose your sauce'}
          {step === 3 && '3. Choose your cheese'}
          {step === 4 && '4. Add veggies'}
        </h3>
        
        <div className="animate-fade-in" key={step}>
          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
          <button className="btn btn-secondary" onClick={handlePrev} disabled={step === 1}>
            <ArrowLeft size={18} /> Back
          </button>
          
          {step < 4 ? (
            <button className="btn btn-primary" onClick={handleNext}>
              Next Step <ArrowRight size={18} />
            </button>
          ) : (
            <button className="btn btn-primary" onClick={handleComplete}>
              Review Order <Check size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Sidebar Summary */}
      <div className="glass-card" style={{ flex: '1 1 300px', padding: '32px', position: 'sticky', top: '100px' }}>
        <h3 style={{ marginBottom: '24px', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>Your Pizza</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
          {selection.base && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>{selection.base.name}</span>
              <span>₹{selection.base.price}</span>
            </div>
          )}
          {selection.sauce && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>{selection.sauce.name}</span>
              <span>₹{selection.sauce.price}</span>
            </div>
          )}
          {selection.cheese && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>{selection.cheese.name}</span>
              <span>₹{selection.cheese.price}</span>
            </div>
          )}
          {selection.vegetables.map(veg => (
            <div key={veg._id} style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)', paddingLeft: '16px', position: 'relative' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--border-light)' }}>-</span>
                {veg.name}
              </span>
              <span>₹{veg.price}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-light)', paddingTop: '16px', fontSize: '1.2rem', fontWeight: 700 }}>
          <span>Total</span>
          <span style={{ color: 'var(--accent-primary)' }}>₹{calculateTotal()}</span>
        </div>
      </div>

    </div>
  );
};

export default PizzaBuilder;
