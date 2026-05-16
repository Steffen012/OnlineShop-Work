import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { useProductStore } from '../store/useProductStore';

const Header = () => {
  const { lang, setLang } = useProductStore();

  return (
    <header style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '20px 40px', 
      borderBottom: '1px solid var(--border-color)',
      background: 'var(--card-bg)'
    }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-color)' }}>
        <h2 style={{ margin: 0 }}>🛍️ OnlineShop</h2>
      </Link>
      
      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <ThemeToggle />
        
        <button 
          onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}
          style={{ 
            padding: '8px 12px', 
            cursor: 'pointer', 
            borderRadius: '6px', 
            border: '1px solid var(--border-color)', 
            background: 'var(--input-bg)', 
            color: 'var(--text-color)',
            fontWeight: 'bold'
          }}
        >
          {lang === 'ru' ? '🇬🇧 EN' : '🇷🇺 RU'}
        </button>
      </div>
    </header>
  );
};

export default Header;