import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import providerReducer from './slices/providerSlice';
import patientReducer from './slices/patientSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    provider: providerReducer,
    patient: patientReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;