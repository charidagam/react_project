import React from 'react';
import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { clearFilters } from '../store/productsSlice';

const FilterBar = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
  align-items: end;
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  flex: 1;
  min-width: 250px;
`;

const Select = styled.select`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  background: white;
`;

const Label = styled.label`
  font-weight: 500;
  color: #555;
  margin-right: 8px;
`;

const Button = styled.button`
  padding: 12px 20px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  &:hover { background: #c0392b; }
`;

const clothingCategories = ['all', 'groceries', 'mens-shoes', 'mens-shirts', 'mens-watches','beauty','laptops','furniture','automotive'];

export function SearchFilter({ search, category, size, onSearchChange, onCategoryChange, onSizeChange }) {
  const dispatch = useDispatch();

  const handleClear = () => {
    dispatch(clearFilters());
  };

  return (
    <FilterBar>
      <div>
        <Label>Search:</Label>
        <Input
          type="text"
          placeholder="Search products by title..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div>
        <Label>Category:</Label>
        <Select value={category || 'all'} onChange={(e) => onCategoryChange(e.target.value)}>
          {clothingCategories.map((cat) => (
            <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat.replace('-', ' ')}</option>
          ))}
        </Select>
      </div>
      <div>
        <Label>Size:</Label>
        <Select value={size || ''} onChange={(e) => onSizeChange(e.target.value)}>
          <option value="">All Sizes</option>
          {['XS', 'S', 'M', 'L', 'XL'].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </Select>
      </div>
      <Button onClick={handleClear}>Clear Filters</Button>
    </FilterBar>
  );
}
