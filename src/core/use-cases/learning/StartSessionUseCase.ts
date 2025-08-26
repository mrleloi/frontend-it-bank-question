// src/core/use-cases/learning/StartSessionUseCase.ts
import {
  ISessionRepository,
  StartSessionRequest,
} from "../../domain/repositories/ISessionRepository";
import { LearningSession } from "../../domain/entities/Session";

export class StartSessionUseCase {
  constructor(private sessionRepository: ISessionRepository) {}

  async execute(
    userId: string,
    request: StartSessionRequest,
  ): Promise<LearningSession> {
    // Validate request
    this.validateStartSessionRequest(request);

    // Check if user has active session
    const currentSession =
      await this.sessionRepository.getCurrentSession(userId);
    if (currentSession && currentSession.isActive()) {
      throw new Error(
        "You already have an active session. Please end it first.",
      );
    }

    try {
      return await this.sessionRepository.create(userId, request);
    } catch (error) {
      throw new Error("Failed to start learning session");
    }
  }

  private validateStartSessionRequest(request: StartSessionRequest): void {
    if (request.questionLimit && request.questionLimit <= 0) {
      throw new Error("Question limit must be positive");
    }

    if (request.timeLimitMinutes && request.timeLimitMinutes <= 0) {
      throw new Error("Time limit must be positive");
    }

    if (
      request.difficultyMin &&
      (request.difficultyMin < 1 || request.difficultyMin > 5)
    ) {
      throw new Error("Minimum difficulty must be between 1 and 5");
    }

    if (
      request.difficultyMax &&
      (request.difficultyMax < 1 || request.difficultyMax > 5)
    ) {
      throw new Error("Maximum difficulty must be between 1 and 5");
    }

    if (
      request.difficultyMin &&
      request.difficultyMax &&
      request.difficultyMin > request.difficultyMax
    ) {
      throw new Error("Minimum difficulty cannot exceed maximum");
    }
  }
}
