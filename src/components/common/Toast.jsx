import React from 'react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: '#282c3f',
        color: '#ffffff',
        padding: '12px 22px',
        borderRadius: '4px',
        fontSize: '14px',
        fontWeight: 600,
        letterSpacing: '0.2px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.22)',
        zIndex: 1200,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        borderLeft: '4px solid #ff3f6c',
      }}
    >
      {message}
    </div>
  );
}
