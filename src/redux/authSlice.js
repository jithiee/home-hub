import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';

const storedUser = JSON.parse(localStorage.getItem('homehub_user') || 'null');

export const loginUser = createAsyncThunk('auth/loginUser', async (credentials, { rejectWithValue }) => {
  const { data } = await api.get(`/users?email=${encodeURIComponent(credentials.email)}&password=${encodeURIComponent(credentials.password)}`);
  const user = data[0];
  if (!user) return rejectWithValue('Invalid email or password');
  const { password, ...safeUser } = user;
  localStorage.setItem('homehub_user', JSON.stringify(safeUser));
  return safeUser;
});

export const registerUser = createAsyncThunk('auth/registerUser', async (payload, { rejectWithValue }) => {
  const { data: existing } = await api.get(`/users?email=${encodeURIComponent(payload.email)}`);
  if (existing.length) return rejectWithValue('Email already registered');
  const user = { id: crypto.randomUUID(), role: 'customer', city: '', avatar: '', ...payload };
  const { data } = await api.post('/users', user);
  const { password, ...safeUser } = data;
  localStorage.setItem('homehub_user', JSON.stringify(safeUser));
  return safeUser;
});

export const updateProfile = createAsyncThunk('auth/updateProfile', async ({ id, values }) => {
  const { data } = await api.patch(`/users/${id}`, values);
  const { password, ...safeUser } = data;
  localStorage.setItem('homehub_user', JSON.stringify(safeUser));
  return safeUser;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: storedUser,
    isAuthenticated: Boolean(storedUser),
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('homehub_user');
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Login failed';
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Registration failed';
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
