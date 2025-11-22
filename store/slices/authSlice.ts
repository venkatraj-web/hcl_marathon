import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { User, UserRole, WellnessGoal } from '../../types';
// import axios from 'axios'; // In a real app

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

// Initial state
const savedUser = localStorage.getItem('health_user');
const initialState: AuthState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  loading: false,
  error: null,
};

// Mock Data Generator
const generateMockUser = (role: UserRole, name: string): User => ({
  id: '123',
  name,
  email: role === UserRole.PROVIDER ? 'provider@health.com' : 'patient@health.com',
  role,
  goals: role === UserRole.PATIENT ? [
    { id: 'g1', type: 'STEPS', current: 3620, target: 6000, unit: 'steps', lastUpdated: new Date().toISOString() },
    { id: 'g2', type: 'ACTIVE_TIME', current: 56, target: 60, unit: 'mins', lastUpdated: new Date().toISOString() },
    { id: 'g3', type: 'SLEEP', current: 6.5, target: 8, unit: 'hrs', lastUpdated: new Date().toISOString() },
  ] : [],
  allergies: ['Peanuts'],
  medications: ['Vitamin D']
});

// Async Thunks
export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ role, name }: { role: UserRole; name: string }, { rejectWithValue }) => {
    try {
      // Simulate API call
      // const response = await axios.post('/api/login', { role, name });
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const user = generateMockUser(role, name);
      localStorage.setItem('health_user', JSON.stringify(user));
      return user;
    } catch (err) {
      return rejectWithValue('Login failed');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ role, name }: { role: UserRole; name: string }, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const user = generateMockUser(role, name);
      localStorage.setItem('health_user', JSON.stringify(user));
      return user;
    } catch (err) {
      return rejectWithValue('Registration failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      localStorage.removeItem('health_user');
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;