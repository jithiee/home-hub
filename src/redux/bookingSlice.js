import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';

export const fetchBookings = createAsyncThunk('bookings/fetchBookings', async () => {
  const { data } = await api.get('/bookings');
  return data;
});

export const createBooking = createAsyncThunk('bookings/createBooking', async (payload) => {
  const { data } = await api.post('/bookings', {
    ...payload,
    id: crypto.randomUUID(),
    status: 'pending',
    createdAt: new Date().toISOString().slice(0, 10),
  });
  return data;
});

export const updateBookingStatus = createAsyncThunk('bookings/updateBookingStatus', async ({ id, status }) => {
  const { data } = await api.patch(`/bookings/${id}`, { status });
  return data;
});

export const deleteBooking = createAsyncThunk('bookings/deleteBooking', async (id) => {
  await api.delete(`/bookings/${id}`);
  return id;
});

const bookingSlice = createSlice({
  name: 'bookings',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookings.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBookings.rejected, (state) => {
        state.loading = false;
        state.error = 'Unable to load bookings';
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateBookingStatus.fulfilled, (state, action) => {
        state.items = state.items.map((item) => (item.id === action.payload.id ? action.payload : item));
      })
      .addCase(deleteBooking.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export default bookingSlice.reducer;
