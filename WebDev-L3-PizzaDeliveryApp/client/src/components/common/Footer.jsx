import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      borderTop: '1px solid var(--border-light)',
      padding: '24px 0',
      textAlign: 'center',
      color: 'var(--text-secondary)',
      marginTop: 'auto'
    }}>
      <div className="container">
        <p>&copy; {new Date().getFullYear()} PEETZA. Crafted with ❤️.</p>
      </div>
    </footer>
  );
};

export default Footer;
