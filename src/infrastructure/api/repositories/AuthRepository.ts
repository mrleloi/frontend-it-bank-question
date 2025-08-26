// src/infrastructure/api/repositories/AuthRepository.ts
import {
  IAuthRepository,
  LoginRequest,
  RegisterRequest,
  AuthTokens,
} from "../../../core/domain/repositories/IAuthRepository";
import { User } from "../../../core/domain/entities/User";
import { apiClient } from "../client/axiosInstance";

export class AuthRepository implements IAuthRepository {
  async login(request: LoginRequest): Promise<AuthTokens> {
    const formData = new URLSearchParams();
    formData.append("username", request.usernameOrEmail);
    formData.append("password", request.password);

    const response = await apiClient.post<any>("/auth/login", formData);

    // Store tokens
    this.storeTokens(response.access_token, response.refresh_token);

    return {
      accessToken: response.access_token,
      refreshToken: response.refresh_token,
      tokenType: response.token_type || "Bearer",
      expiresIn: response.expires_in || 3600,
      user: User.fromDTO(response.user),
    };
  }

  async register(request: RegisterRequest): Promise<User> {
    const response = await apiClient.post<any>("/auth/register", {
      email: request.email,
      username: request.username,
      password: request.password,
      full_name: request.fullName,
      timezone: request.timezone || "UTC",
      language: request.language || "en",
    });

    return User.fromDTO(response);
  }

  async refreshToken(refreshToken: string): Promise<AuthTokens> {
    const response = await apiClient.post<any>("/auth/refresh", {
      refresh_token: refreshToken,
    });

    this.storeTokens(response.access_token, response.refresh_token);

    return {
      accessToken: response.access_token,
      refreshToken: response.refresh_token,
      tokenType: response.token_type || "Bearer",
      expiresIn: response.expires_in || 3600,
      user: User.fromDTO(response.user),
    };
  }

  async verifyEmail(token: string): Promise<void> {
    await apiClient.post(`/auth/verify-email/${token}`);
  }

  async requestPasswordReset(email: string): Promise<void> {
    await apiClient.post("/auth/reset-password", { email });
  }

  async confirmPasswordReset(
    token: string,
    newPassword: string,
  ): Promise<void> {
    await apiClient.post("/auth/reset-password/confirm", {
      token,
      new_password: newPassword,
    });
  }

  async logout(): Promise<void> {
    this.clearTokens();
  }

  private storeTokens(accessToken: string, refreshToken: string): void {
    if (typeof window !== "undefined") {
      // Store in memory first (more secure)
      (window as any).__auth_token__ = accessToken;

      // Backup in localStorage
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
    }
  }

  private clearTokens(): void {
    if (typeof window !== "undefined") {
      delete (window as any).__auth_token__;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    }
  }
}
