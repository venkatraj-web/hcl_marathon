import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { WellnessGoal } from '../../types';
import { getDailyHealthTip } from '../../services/geminiService';

interface PatientState {
  goals: WellnessGoal[];
  tip: string;
  loading: boolean;
  tipLoading: boolean;
}

const initialState: PatientState = {
  goals: [],
  tip: 'Welcome to your health dashboard',
  loading: false,
  tipLoading: false,
};

export const fetchDailyTip = createAsyncThunk(
  'patient/fetchTip',
  async () => {
    const tip = await getDailyHealthTip();
    return tip;
  }
);

export const logGoalProgress = createAsyncThunk(
  'patient/logProgress',
  async ({ id, amount }: { id: string, amount: number }, { getState, rejectWithValue }) => {
    try {
       // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      return { id, amount };
    } catch (error) {
      return rejectWithValue('Failed to log progress');
    }
  }
);

const patientSlice = createSlice({
  name: 'patient',
  initialState,
  reducers: {
    setInitialGoals: (state, action: PayloadAction<WellnessGoal[]>) => {
      state.goals = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDailyTip.pending, (state) => {
        state.tipLoading = true;
      })
      .addCase(fetchDailyTip.fulfilled, (state, action) => {
        state.tipLoading = false;
        state.tip = action.payload;
      })
      .addCase(logGoalProgress.fulfilled, (state, action) => {
        const { id, amount } = action.payload;
        const goal = state.goals.find(g => g.id === id);
        if (goal) {
          let increment = amount;
          if (goal.type === 'STEPS') increment = 500;
          if (goal.type === 'ACTIVE_TIME') increment = 15;
          if (goal.type === 'SLEEP') increment = 0.5;
          
          goal.current = Math.min(goal.current + increment, goal.target * 1.5);
        }
      });
  },
});

export const { setInitialGoals } = patientSlice.actions;
export default patientSlice.reducer;