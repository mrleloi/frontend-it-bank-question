// src/presentation/hooks/api/useAuth.ts
import { useCallback } from "react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../infrastructure/store/hooks";
import {
  loginAsync,
  registerAsync,
  logout,
  clearError,
} from "../../../infrastructure/store/slices/authSlice";
import {
  LoginRequest,
  RegisterRequest,
} from "../../../core/domain/repositories/IAuthRepository";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, loading, error } = useAppSelector(
    (state) => state.auth,
  );

  const login = useCallback(
    async (request: LoginRequest) => {
      const result = await dispatch(loginAsync(request));
      return result;
    },
    [dispatch],
  );

  const register = useCallback(
    async (request: RegisterRequest) => {
      const result = await dispatch(registerAsync(request));
      return result;
    },
    [dispatch],
  );

  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    register,
    logout: handleLogout,
    clearError: clearAuthError,
  };
};
