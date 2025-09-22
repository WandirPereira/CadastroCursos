import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import usersReducer from '../features/users/usersSlice';
import addressReducer from '../features/address/addressSlice';
import coursesReducer from '../features/courses/coursesSlice';
import accessControlReducer from '../features/accessControl/accessControlSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    address: addressReducer,
    courses: coursesReducer,
    accessControl: accessControlReducer,
  },
});

export default store;