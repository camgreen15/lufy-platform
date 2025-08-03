import React from 'react';

const TestHomepage = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0a0a0a, #1a1a1a)',
      color: 'white',
      padding: '2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
        LUFY Test Page
      </h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
        Testing if the basic page loads correctly
      </p>
      <button style={{
        background: 'linear-gradient(135deg, #00d4ff, #0099cc)',
        color: 'white',
        border: 'none',
        padding: '1rem 2rem',
        borderRadius: '8px',
        fontSize: '1rem',
        cursor: 'pointer'
      }}>
        Test Button
      </button>
    </div>
  );
};

export default TestHomepage;
