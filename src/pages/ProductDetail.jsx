import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { useProductStore } from '../store/useProductStore';
import { ru } from '../locales/ru';
import { en } from '../locales/en';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const ProductDetail = () => {
  const { id } = useParams();
  const lang = useProductStore((state) => state.lang);
  const t = lang === 'ru' ? ru : en;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios.get(`https://dummyjson.com/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="container"><p style={{ textAlign: 'center', color: 'var(--text-color)' }}>{t.loading}</p></div>;
  if (error) return <div className="container"><p style={{ color: 'red', textAlign: 'center' }}>{t.error}: {error}</p></div>;
  if (!product) return <div className="container"><p style={{ textAlign: 'center', color: 'var(--text-color)' }}>Товар отсутствует</p></div>;

  // Strict check for the 5 selected discount items
  const allowedDiscountIds = [1, 12, 21, 90, 167];
  const hasDiscount = product.discountPercentage && allowedDiscountIds.includes(Number(product.id));

  const discountedPrice = hasDiscount
    ? (product.price * (1 - product.discountPercentage / 100)).toFixed(2)
    : product.price;

  return (
    <div className="container" style={{ maxWidth: '800px', padding: '20px' }}>
      <Link to="/" style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: 'bold' }}>
        ← {t.back || 'Back to home'}
      </Link>
      
      <h1 style={{ marginTop: '20px', marginBottom: '20px', color: 'var(--text-color)' }}>{product.title}</h1>
      
      {/* Restored Multi-Image Swiper Slider Card */}
      {product.images && product.images.length > 0 && (
        <div style={{ 
          margin: '20px 0', 
          background: 'var(--card-bg, #fff)', 
          borderRadius: '12px', 
          padding: '20px',
          border: '1px solid var(--border-color)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            navigation={true}
            pagination={{ clickable: true }}
            style={{ 
              height: '400px',
              '--swiper-navigation-color': 'var(--accent-color, #007aff)',
              '--swiper-pagination-color': 'var(--accent-color, #007aff)',
              '--swiper-navigation-size': '28px'
            }}
          >
            {product.images.map((img, index) => (
              <SwiperSlide key={index} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'transparent' }}>
                <img 
                  src={img} 
                  alt={`${product.title} view ${index + 1}`} 
                  style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', borderRadius: '8px' }} 
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      <p style={{ fontSize: '18px', lineHeight: '1.6', margin: '20px 0', color: 'var(--text-color)' }}>{product.description}</p>
      
      {/* Price section layout matching your screenshot blueprint */}
      <div style={{ fontSize: '20px', margin: '25px 0', padding: '15px', background: 'var(--card-bg)', borderRadius: '8px' }}>
        {hasDiscount ? (
          <>
            <div style={{ marginBottom: '5px', color: 'var(--text-color)' }}>
              {t.price}: <span style={{ textDecoration: 'line-through', color: '#888' }}>${product.price}</span>
            </div>
            <div>
              <strong style={{ color: 'var(--text-color)' }}>{t.discountPrice}: <span style={{ color: '#e53935' }}>${discountedPrice}</span></strong>
            </div>
          </>
        ) : (
          <div style={{ color: 'var(--text-color)' }}>
            <strong>{t.price}: <span style={{ color: 'var(--accent-color)' }}>${product.price}</span></strong>
          </div>
        )}
      </div>
      
      <p style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text-color)' }}>{t.stock}: {product.stock}</p>
    </div>
  );
};

export default ProductDetail;