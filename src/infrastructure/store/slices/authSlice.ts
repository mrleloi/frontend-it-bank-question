// src/infrastructure/store/slices/authSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../../../core/domain/entities/User";
import { AuthRepository } from "../../api/repositories/AuthRepository";
import {
  LoginRequest,
  RegisterRequest,
} from "../../../core/domain/repositories/IAuthRepository";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authRepository = new AuthRepository();

// Async thunks
export const loginAsync = createAsyncThunk(
  "auth/login",
  async (request: LoginRequest) => {
    const result = await authRepository.login(request);
    return result;
  },
);

export const registerAsync = createAsyncThunk(
  "auth/register",
  async (request: RegisterRequest) => {
    const user = await authRepository.register(request);
    return user;
  },
);

export const refreshTokenAsync = createAsyncThunk(
  "auth/refreshToken",
  async (refreshToken: string) => {
    const result = await authRepository.refreshToken(refreshToken);
    return result;
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      authRepository.logout();
    },
    clearError: (state) => {
      state.error = null;
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Login failed";
        state.isAuthenticated = false;
        state.user = null;
      })
      // Register
      .addCase(registerAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerAsync.fulfilled, (state) => {
        state.loading = false;
        // Don't auto-login after registration (need email verification)
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Registration failed";
      })
      // Refresh token
      .addCase(refreshTokenAsync.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
      });
  },
});

export const { logout, clearError, setUser } = authSlice.actions;
export default authSlice.reducer;
