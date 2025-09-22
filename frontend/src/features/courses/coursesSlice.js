import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import jwtApi from '../../api/jwtApi';

export const fetchCourses = createAsyncThunk('courses/fetchCourses', async () => {
  const response = await jwtApi.get('/courses');
  return response.data;
});

export const registerCourse = createAsyncThunk('courses/registerCourse', async (courseData) => {
  const response = await jwtApi.post('/courses', courseData);
  return response.data;
});

const coursesSlice = createSlice({
  name: 'courses',
  initialState: {
    courses: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    clearCourses: (state) => {
      state.courses = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.courses = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(registerCourse.fulfilled, (state, action) => {
        state.courses.push(action.payload);
      });
  },
});

export const { clearCourses } = coursesSlice.actions;

export default coursesSlice.reducer;