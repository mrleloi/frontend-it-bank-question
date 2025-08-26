// src/core/use-cases/auth/RegisterUseCase.ts
import {
  IAuthRepository,
  RegisterRequest,
} from "../../domain/repositories/IAuthRepository";
import { User } from "../../domain/entities/User";

export class RegisterUseCase {
  constructor(private authRepository: IAuthRepository) {}

  async execute(request: RegisterRequest): Promise<User> {
    // Validate request
    this.validateRegistrationRequest(request);

    try {
      const user = await this.authRepository.register(request);
      return user;
    } catch (error) {
      // Handle specific errors
      if (error instanceof Error) {
        if (error.message.includes("email")) {
          throw new Error("Email address is already registered");
        }
        if (error.message.includes("username")) {
          throw new Error("Username is already taken");
        }
      }
      throw new Error("Registration failed. Please try again.");
    }
  }

  private validateRegistrationRequest(request: RegisterRequest): void {
    // Email validation
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(request.email)) {
      throw new Error("Invalid email format");
    }

    // Username validation
    if (request.username.length < 3 || request.username.length > 50) {
      throw new Error("Username must be between 3 and 50 characters");
    }

    if (!/^[a-zA-Z0-9_]+$/.test(request.username)) {
      throw new Error(
        "Username can only contain letters, numbers, and underscores",
      );
    }

    // Password validation
    if (request.password.length < 8) {
      throw new Error("Password must be at least 8 characters");
    }

    if (!/(?=.*[a-z])/.test(request.password)) {
      throw new Error("Password must contain at least one lowercase letter");
    }

    if (!/(?=.*[A-Z])/.test(request.password)) {
      throw new Error("Password must contain at least one uppercase letter");
    }

    if (!/(?=.*\d)/.test(request.password)) {
      throw new Error("Password must contain at least one digit");
    }
  }
}
