import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import jwtApi from '../../api/jwtApi';

export const fetchAddresses = createAsyncThunk('address/fetchAddresses', async () => {
  const response = await jwtApi.get('/addresses');
  return response.data;
});

export const addAddress = createAsyncThunk('address/addAddress', async (address) => {
  const response = await jwtApi.post('/addresses', address);
  return response.data;
});

export const addressSlice = createSlice({
  name: 'address',
  initialState: {
    addresses: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    clearAddresses: (state) => {
      state.addresses = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAddresses.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchAddresses.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.addresses = action.payload;
      })
      .addCase(fetchAddresses.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addAddress.fulfilled, (state, action) => {
        state.addresses.push(action.payload);
      });
  },
});

export const { clearAddresses } = addressSlice.actions;

export default addressSlice.reducer;