// src/infrastructure/store/slices/sessionSlice.ts (Fixed version)
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { LearningSession } from '../../../core/domain/entities/Session';
import { Question } from '../../../core/domain/entities/Question';

interface SessionState {
  currentSession: LearningSession | null;
  currentQuestion: Question | null;
  loading: boolean;
  error: string | null;
  timeStarted: number | null;
  pausedTime: number;
}

const initialState: SessionState = {
  currentSession: null,
  currentQuestion: null,
  loading: false,
  error: null,
  timeStarted: null,
  pausedTime: 0,
};

// Fix the async thunk typing
export const startSessionAsync = createAsyncThunk<
    LearningSession, // Return type
    { userId: string; facetId?: string }, // Argument type
    { rejectValue: string } // ThunkAPI config
>(
    'session/start',
    async (params, { rejectWithValue }) => {
      try {
        // This would call the use case to start a session
        console.log('Starting session for user:', params.userId, 'facet:', params.facetId);

        // For now, return a mock session
        // In real implementation, this would call StartSessionUseCase
        throw new Error('Not implemented yet - integrate with StartSessionUseCase');

        // Example of what this should look like:
        // const startSessionUseCase = container.resolve('StartSessionUseCase');
        // return await startSessionUseCase.execute(params.userId, {
        //   facetId: params.facetId,
        // });
      } catch (error) {
        return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
      }
    }
);

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    setCurrentSession: (state, action: PayloadAction<LearningSession>) => {
      state.currentSession = action.payload;
    },
    setCurrentQuestion: (state, action: PayloadAction<Question | null>) => {
      state.currentQuestion = action.payload;
      state.timeStarted = action.payload ? Date.now() : null;
    },
    pauseSession: (state) => {
      if (state.timeStarted) {
        state.pausedTime += Date.now() - state.timeStarted;
        state.timeStarted = null;
      }
    },
    resumeSession: (state) => {
      state.timeStarted = Date.now();
    },
    clearSession: (state) => {
      state.currentSession = null;
      state.currentQuestion = null;
      state.timeStarted = null;
      state.pausedTime = 0;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    incrementAnsweredQuestions: (state) => {
      if (state.currentSession) {
        // This would update the session metrics
        // In real implementation, you'd update the session entity
        console.log('Increment answered questions');
      }
    },
  },
  extraReducers: (builder) => {
    builder
        .addCase(startSessionAsync.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(startSessionAsync.fulfilled, (state, action) => {
          state.loading = false;
          state.currentSession = action.payload;
        })
        .addCase(startSessionAsync.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload || 'Failed to start session';
        });
  },
});

export const {
  setCurrentSession,
  setCurrentQuestion,
  pauseSession,
  resumeSession,
  clearSession,
  setError,
  clearError,
  incrementAnsweredQuestions,
} = sessionSlice.actions;

export default sessionSlice.reducer;