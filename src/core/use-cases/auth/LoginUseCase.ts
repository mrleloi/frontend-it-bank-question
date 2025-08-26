// src/core/use-cases/auth/LoginUseCase.ts
import {
  IAuthRepository,
  LoginRequest,
  AuthTokens,
} from "../../domain/repositories/IAuthRepository";

export class LoginUseCase {
  constructor(private authRepository: IAuthRepository) {}

  async execute(request: LoginRequest): Promise<AuthTokens> {
    // Validate request
    if (!request.usernameOrEmail?.trim()) {
      throw new Error("Username or email is required");
    }

    if (!request.password?.trim()) {
      throw new Error("Password is required");
    }

    try {
      const tokens = await this.authRepository.login(request);

      // Store tokens securely (implementation will handle this)
      return tokens;
    } catch (error) {
      // Re-throw with user-friendly message
      throw new Error("Invalid credentials or account not found");
    }
  }
}
