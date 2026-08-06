import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';

export const fetchReviews = createAsyncThunk('reviews/fetchReviews', async () => {
  const { data } = await api.get('/reviews');
  return data;
});

export const saveReview = createAsyncThunk('reviews/saveReview', async ({ existingId, review }) => {
  if (existingId) {
    const { data } = await api.patch(`/reviews/${existingId}`, review);
    return data;
  }
  const { data } = await api.post('/reviews', { ...review, id: crypto.randomUUID() });
  return data;
});

export const deleteReview = createAsyncThunk('reviews/deleteReview', async (id) => {
  await api.delete(`/reviews/${id}`);
  return id;
});

const reviewSlice = createSlice({
  name: 'reviews',
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviews.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(saveReview.fulfilled, (state, action) => {
        const exists = state.items.some((item) => item.id === action.payload.id);
        state.items = exists ? state.items.map((item) => (item.id === action.payload.id ? action.payload : item)) : [action.payload, ...state.items];
      })
      .addCase(deleteReview.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export default reviewSlice.reducer;
