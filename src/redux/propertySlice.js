import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';

export const fetchProperties = createAsyncThunk('properties/fetchProperties', async () => {
  const { data } = await api.get('/properties');
  return data;
});

export const createProperty = createAsyncThunk('properties/createProperty', async (payload) => {
  const { data } = await api.post('/properties', { ...payload, id: crypto.randomUUID(), createdAt: new Date().toISOString().slice(0, 10) });
  return data;
});

export const updateProperty = createAsyncThunk('properties/updateProperty', async ({ id, values }) => {
  const { data } = await api.patch(`/properties/${id}`, values);
  return data;
});

export const deleteProperty = createAsyncThunk('properties/deleteProperty', async (id) => {
  await api.delete(`/properties/${id}`);
  return id;
});

const propertySlice = createSlice({
  name: 'properties',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProperties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProperties.rejected, (state) => {
        state.loading = false;
        state.error = 'Unable to load properties';
      })
      .addCase(createProperty.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateProperty.fulfilled, (state, action) => {
        state.items = state.items.map((item) => (item.id === action.payload.id ? action.payload : item));
      })
      .addCase(deleteProperty.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export default propertySlice.reducer;
