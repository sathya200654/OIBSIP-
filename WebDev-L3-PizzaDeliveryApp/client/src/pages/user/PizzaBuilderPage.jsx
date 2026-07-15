import React from 'react';
import PizzaBuilder from '../../components/pizza/PizzaBuilder';

const PizzaBuilderPage = () => {
  return (
    <div className="page-wrapper container animate-fade-in" style={{ padding: '40px 24px' }}>
      <h2 style={{ marginBottom: '8px' }}>Build Your Pizza</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
        Select your base, sauce, cheese, and vegetables.
      </p>
      
      <PizzaBuilder />
    </div>
  );
};

export default PizzaBuilderPage;
