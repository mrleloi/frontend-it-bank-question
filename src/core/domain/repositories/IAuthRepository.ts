// src/core/domain/repositories/IAuthRepository.ts
import { User } from "../entities/User";

export interface LoginRequest {
  usernameOrEmail: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
  fullName?: string;
  timezone?: string;
  language?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: User;
}

export interface IAuthRepository {
  login(request: LoginRequest): Promise<AuthTokens>;
  register(request: RegisterRequest): Promise<User>;
  refreshToken(refreshToken: string): Promise<AuthTokens>;
  verifyEmail(token: string): Promise<void>;
  requestPasswordReset(email: string): Promise<void>;
  confirmPasswordReset(token: string, newPassword: string): Promise<void>;
  logout(): Promise<void>;
}
