import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE = 'https://dummyjson.com/products';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ search = '', category = '', size = '' }, { rejectWithValue }) => {
    try {
      let url = `${API_BASE}?limit=100`;
      if (search) url += `&q=${encodeURIComponent(search)}`;
      if (category) url += `&category=${category}`;
      return await (await fetch(url)).json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE}/${id}`);
      if (!response.ok) throw new Error('Product not found');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    currentProduct: null,
    status: 'idle',
    error: null,
    search: '',
    category: '',
    size: ''
  },
  reducers: {
    setSearch: (state, action) => { state.search = action.payload; },
    setCategory: (state, action) => { state.category = action.payload; },
    setSize: (state, action) => { state.size = action.payload; },
    clearFilters: (state) => {
      state.search = ''; state.category = ''; state.size = '';
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.products || [];
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { setSearch, setCategory, setSize, clearFilters } = productsSlice.actions;
export default productsSlice.reducer;

