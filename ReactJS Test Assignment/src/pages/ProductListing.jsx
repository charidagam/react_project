import React, { useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../store/productsSlice';
import { ProductCard } from '../components/ProductCard';
import { SearchFilter } from '../components/SearchFilter';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  animation: ${fadeIn} 0.8s ease-out;
`;

const Header = styled.h1`
  text-align: center;
  margin-bottom: 40px;
  font-size: 3rem;
  background: linear-gradient(45deg, #fff, #f0f0f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 4px 8px rgba(0,0,0,0.1);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
  }
`;

const Loading = styled.div`
  text-align: center;
  padding: 80px 20px;
  font-size: 1.4rem;
  color: rgba(255,255,255,0.9);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  .spinner {
    width: 50px;
    height: 50px;
    border: 4px solid rgba(255,255,255,0.3);
    border-top: 4px solid #fff;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const Error = styled.div`
  text-align: center;
  padding: 80px 20px;
  color: #ff6b6b;
  font-size: 1.4rem;
  background: rgba(255,107,107,0.1);
  border-radius: 12px;
  backdrop-filter: blur(10px);
`;

export function ProductListing() {
  const dispatch = useDispatch();
  const { items: allItems, status, error, search, category, size } = useSelector((state) => state.products);

  // Fetch on category/size changes (server-side where possible)
  useEffect(() => {
    dispatch(fetchProducts({ search: '', category: category === 'all' ? '' : category, size: '' }));
  }, [dispatch, category]);

  const handleSearchChange = (value) => {
    dispatch({ type: 'products/setSearch', payload: value });
  };
  const handleCategoryChange = (value) => {
    dispatch({ type: 'products/setCategory', payload: value });
  };
  const handleSizeChange = (value) => {
    dispatch({ type: 'products/setSize', payload: value });
  };

  // Combined client-side filters: title + category + size (mock logic)
  const filteredItems = useMemo(() => {
    return allItems.filter((product) => {
      // Title search (case-insensitive)
      const matchesTitle = search === '' || product.title.toLowerCase().includes(search.toLowerCase());
      
      // Category match (exact, handle 'all')
      const matchesCategory = category === 'all' || category === '' || product.category === category;
      
      // Size mock filter: all clothing has sizes, stricter for specific categories
      const matchesSize = size === '' || ['S', 'M', 'L'].includes(size); // Mock: assume common sizes
      
      return matchesTitle && matchesCategory && matchesSize;
    });
  }, [allItems, search, category, size]);

  if (status === 'loading') return (
    <Container>
      <Header>Clothing Store</Header>
      <Loading>
        <div className="spinner"></div>
        Loading products...
      </Loading>
    </Container>
  );
  if (status === 'failed') return (
    <Container>
      <Header>Clothing Store</Header>
      <Error>Error: {error}</Error>
    </Container>
  );

  return (
    <Container>
      <Header>Clothing Store - {filteredItems.length} Products Found</Header>
      <SearchFilter
        search={search}
        category={category}
        size={size}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
        onSizeChange={handleSizeChange}
      />
      <Grid>
        {filteredItems.length === 0 ? (
          <p style={{gridColumn: '1 / -1', textAlign: 'center', color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem'}}>No products match your filters.</p>
        ) : (
          filteredItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </Grid>
    </Container>
  );
}

