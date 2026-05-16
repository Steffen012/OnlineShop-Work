import React, { useEffect } from 'react';
import * as PaginatorModule from 'react-paginate';
import { useProductStore } from '../store/useProductStore';
import ProductCard from '../components/ProductCard';
import { ru } from '../locales/ru';
import { en } from '../locales/en';

const ReactPaginate = (() => {
  if (PaginatorModule.default && typeof PaginatorModule.default === 'function') {
    return PaginatorModule.default;
  }
  if (PaginatorModule.default && PaginatorModule.default.default) {
    return PaginatorModule.default.default;
  }
  if (typeof PaginatorModule === 'function') {
    return PaginatorModule;
  }
  return PaginatorModule.ReactPaginate || (() => null);
})();

const Home = () => {
  const { 
    products, total, limit, skip, loading, error, fetchProducts, setQueryParams, lang, searchQuery 
  } = useProductStore();

  const t = lang === 'ru' ? ru : en;

  useEffect(() => {
    fetchProducts();
  }, []);

  const handlePageClick = (event) => {
    const newSkip = event.selected * limit;
    setQueryParams({ skip: newSkip });
  };

  const handleSearch = (e) => {
    setQueryParams({ searchQuery: e.target.value, skip: 0 });
  };

  const handleSort = (e) => {
    const value = e.target.value;
    if (!value) {
      setQueryParams({ sortBy: '', order: 'asc', skip: 0 });
    } else {
      const [sortBy, order] = value.split('-');
      setQueryParams({ sortBy, order, skip: 0 });
    }
  };

  const pageCount = Math.ceil(total / limit);

  return (
    <div className="container">
      {/* Поиск и Сортировка */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          value={searchQuery}
          placeholder={t.searchPlaceholder} 
          onChange={handleSearch}
          style={{ 
            padding: '10px 15px', 
            minWidth: '280px', 
            borderRadius: '6px', 
            border: '1px solid var(--border-color)',
            background: 'var(--input-bg)',
            color: 'var(--text-color)'
          }}
        />

        <select 
          onChange={handleSort} 
          style={{ 
            padding: '10px 15px', 
            borderRadius: '6px', 
            border: '1px solid var(--border-color)',
            background: 'var(--input-bg)',
            color: 'var(--text-color)',
            cursor: 'pointer'
          }}
        >
          <option value="">{t.sortDefault}</option>
          <option value="title-asc">{t.sortTitleAz}</option>
          <option value="title-desc">{t.sortTitleZa}</option>
          <option value="price-asc">{t.sortPriceAsc}</option>
          <option value="price-desc">{t.sortPriceDesc}</option>
          <option value="stock-asc">{t.sortStock}</option>
        </select>
      </div>

      {loading && <p style={{ textAlign: 'center', fontSize: '18px' }}>{t.loading}</p>}
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{t.error}: {error}</p>}

      {!loading && products.length > 0 && (
        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {!loading && products.length === 0 && !error && (
        <p style={{ textAlign: 'center' }}>{t.notFound}</p>
      )}

      {/* Пагинация */}
      {!loading && total > limit && ReactPaginate && (
        <ReactPaginate
          breakLabel="..."
          nextLabel="&raquo;"
          previousLabel="&laquo;"
          onPageChange={handlePageClick}
          pageRangeDisplayed={3}
          marginPagesDisplayed={1}
          pageCount={pageCount}
          className="pagination"
          activeClassName="active"
          disabledClassName="disabled"
          forcePage={Math.floor(skip / limit)}
        />
      )}
    </div>
  );
};

export default Home;