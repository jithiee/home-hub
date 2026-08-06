import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const { data } = await api.get('/users');
  return data.map(({ password, ...user }) => user);
});

export const fetchAgents = createAsyncThunk('users/fetchAgents', async () => {
  const { data } = await api.get('/agents');
  return data;
});

export const createAgent = createAsyncThunk('users/createAgent', async (payload) => {
  const { data } = await api.post('/agents', { ...payload, id: crypto.randomUUID(), rating: Number(payload.rating || 4.5) });
  return data;
});

export const updateAgent = createAsyncThunk('users/updateAgent', async ({ id, values }) => {
  const { data } = await api.patch(`/agents/${id}`, values);
  return data;
});

export const deleteAgent = createAsyncThunk('users/deleteAgent', async (id) => {
  await api.delete(`/agents/${id}`);
  return id;
});

const userSlice = createSlice({
  name: 'users',
  initialState: { users: [], agents: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
      })
      .addCase(fetchAgents.fulfilled, (state, action) => {
        state.agents = action.payload;
      })
      .addCase(createAgent.fulfilled, (state, action) => {
        state.agents.unshift(action.payload);
      })
      .addCase(updateAgent.fulfilled, (state, action) => {
        state.agents = state.agents.map((item) => (item.id === action.payload.id ? action.payload : item));
      })
      .addCase(deleteAgent.fulfilled, (state, action) => {
        state.agents = state.agents.filter((item) => item.id !== action.payload);
      });
  },
});

export default userSlice.reducer;
