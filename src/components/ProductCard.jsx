import React from 'react';
import { Link } from 'react-router-dom';
import { useProductStore } from '../store/useProductStore';
import { ru } from '../locales/ru';
import { en } from '../locales/en';

const ProductCard = ({ product }) => {
  const lang = useProductStore((state) => state.lang);
  const t = lang === 'ru' ? ru : en;

  // Strict list of the only 5 item IDs allowed to have discounts
  const allowedDiscountIds = [1, 12, 21, 90, 167];
  
  // Verify both the API has a discount and the ID matches our authorized list
  const hasDiscount = product.discountPercentage && allowedDiscountIds.includes(Number(product.id));

  // Calculate the custom markdown price safely
  const discountedPrice = hasDiscount
    ? (product.price * (1 - product.discountPercentage / 100)).toFixed(2)
    : product.price;

  return (
    <div className="product-card" style={{
      background: 'var(--card-bg)',
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      height: '100%'
    }}>
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        {product.thumbnail && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
            <img 
              src={product.thumbnail} 
              alt={product.title} 
              style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', borderRadius: '4px' }} 
            />
          </div>
        )}
        <h3 style={{ fontSize: '16px', margin: '15px 0 10px 0', color: 'var(--text-color)', minHeight: '44px', overflow: 'hidden' }}>
          {product.title}
        </h3>
      </Link>

      <div style={{ marginTop: 'auto' }}>
        {hasDiscount ? (
          <div style={{ margin: '10px 0' }}>
            <span style={{ textDecoration: 'line-through', color: '#888', marginRight: '8px', fontSize: '14px' }}>
              ${product.price}
            </span>
            <strong style={{ color: '#e53935', fontSize: '18px' }}>
              ${discountedPrice}
            </strong>
          </div>
        ) : (
          <div style={{ margin: '10px 0' }}>
            <strong style={{ color: 'var(--accent-color)', fontSize: '18px' }}>
              ${product.price}
            </strong>
          </div>
        )}
        <p style={{ fontSize: '13px', color: 'var(--text-color)', opacity: 0.8, margin: 0 }}>
          {t.stock}: {product.stock}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;