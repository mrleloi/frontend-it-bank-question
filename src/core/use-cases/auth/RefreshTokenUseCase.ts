// src/core/use-cases/auth/RefreshTokenUseCase.ts
import {
  IAuthRepository,
  AuthTokens,
} from "../../domain/repositories/IAuthRepository";

export class RefreshTokenUseCase {
  constructor(private authRepository: IAuthRepository) {}

  async execute(refreshToken: string): Promise<AuthTokens> {
    if (!refreshToken?.trim()) {
      throw new Error("Refresh token is required");
    }

    try {
      return await this.authRepository.refreshToken(refreshToken);
    } catch (error) {
      throw new Error("Invalid or expired refresh token");
    }
  }
}
