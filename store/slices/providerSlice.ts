import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { PatientCompliance } from '../../types';
// import axios from 'axios';

interface ProviderState {
  patients: PatientCompliance[];
  loading: boolean;
  error: string | null;
}

const INITIAL_PATIENTS: PatientCompliance[] = [
  { id: '1', patientName: 'David Miller', status: 'COMPLIANT', lastVisit: '2023-10-15', missedCheckups: 0 },
  { id: '2', patientName: 'Sarah Connor', status: 'AT_RISK', lastVisit: '2023-08-20', missedCheckups: 1 },
  { id: '3', patientName: 'John Doe', status: 'NON_COMPLIANT', lastVisit: '2023-01-10', missedCheckups: 3 },
  { id: '4', patientName: 'Emily Blunt', status: 'COMPLIANT', lastVisit: '2023-11-01', missedCheckups: 0 },
  { id: '5', patientName: 'James Bond', status: 'AT_RISK', lastVisit: '2023-09-12', missedCheckups: 1 },
  { id: '6', patientName: 'Ellen Ripley', status: 'COMPLIANT', lastVisit: '2023-12-05', missedCheckups: 0 },
];

const initialState: ProviderState = {
  patients: INITIAL_PATIENTS,
  loading: false,
  error: null,
};

// Thunks
export const fetchPatients = createAsyncThunk(
  'provider/fetchPatients',
  async (_, { rejectWithValue }) => {
    try {
      // const response = await axios.get('/api/patients');
      await new Promise(resolve => setTimeout(resolve, 500));
      return INITIAL_PATIENTS; 
    } catch (error) {
      return rejectWithValue('Failed to fetch patients');
    }
  }
);

export const addPatient = createAsyncThunk(
  'provider/addPatient',
  async (patient: PatientCompliance, { rejectWithValue }) => {
    try {
      // const response = await axios.post('/api/patients', patient);
      await new Promise(resolve => setTimeout(resolve, 600));
      return patient;
    } catch (error) {
      return rejectWithValue('Failed to add patient');
    }
  }
);

export const updatePatient = createAsyncThunk(
  'provider/updatePatient',
  async (patient: PatientCompliance, { rejectWithValue }) => {
    try {
      // const response = await axios.put(`/api/patients/${patient.id}`, patient);
      await new Promise(resolve => setTimeout(resolve, 600));
      return patient;
    } catch (error) {
      return rejectWithValue('Failed to update patient');
    }
  }
);

const providerSlice = createSlice({
  name: 'provider',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Add Patient
      .addCase(addPatient.pending, (state) => {
        state.loading = true;
      })
      .addCase(addPatient.fulfilled, (state, action: PayloadAction<PatientCompliance>) => {
        state.loading = false;
        state.patients.push(action.payload);
      })
      // Update Patient
      .addCase(updatePatient.pending, (state) => {
        state.loading = true;
      })
      .addCase(updatePatient.fulfilled, (state, action: PayloadAction<PatientCompliance>) => {
        state.loading = false;
        const index = state.patients.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.patients[index] = action.payload;
        }
      });
  },
});

export default providerSlice.reducer;