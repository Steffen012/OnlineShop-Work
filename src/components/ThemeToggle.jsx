import React from 'react';
import { useProductStore } from '../store/useProductStore';

const ThemeToggle = () => {
  const { theme, setTheme } = useProductStore();

  return (
    <button 
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} 
      style={{
        padding: '8px 14px',
        cursor: 'pointer',
        backgroundColor: 'var(--card-bg)',
        color: 'var(--text-color)',
        border: '1px solid var(--border-color)',
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontWeight: 'bold'
      }}
    >
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
};

export default ThemeToggle;