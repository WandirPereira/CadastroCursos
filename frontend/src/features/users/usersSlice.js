import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import jwtApi from '../../api/jwtApi';

export const registerUser = createAsyncThunk('users/registerUser', async (userData) => {
  const response = await jwtApi.registerUser(userData);
  return response.data;
});

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const response = await jwtApi.fetchUsers();
  return response.data;
});

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearUsers: (state) => {
      state.users = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearUsers } = usersSlice.actions;

export default usersSlice.reducer;