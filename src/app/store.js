import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import { carApi } from '../features/auth/api/carApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [carApi.reducerPath]: carApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(carApi.middleware),
});
