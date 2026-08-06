import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';

export const fetchWishlist = createAsyncThunk('wishlist/fetchWishlist', async (userId) => {
  if (!userId) return [];
  const { data } = await api.get(`/wishlist?userId=${userId}`);
  return data;
});

export const toggleWishlist = createAsyncThunk('wishlist/toggleWishlist', async ({ userId, propertyId, existingId }) => {
  if (existingId) {
    await api.delete(`/wishlist/${existingId}`);
    return { removed: existingId };
  }
  const { data } = await api.post('/wishlist', { id: crypto.randomUUID(), userId, propertyId });
  return { added: data };
});

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: [], loading: false },
  reducers: {
    clearWishlist(state) {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(toggleWishlist.fulfilled, (state, action) => {
        if (action.payload.removed) {
          state.items = state.items.filter((item) => item.id !== action.payload.removed);
        } else {
          state.items.push(action.payload.added);
        }
      });
  },
});

export const { clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
