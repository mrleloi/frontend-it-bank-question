// src/core/use-cases/learning/EndSessionUseCase.ts
import { ISessionRepository } from "../../domain/repositories/ISessionRepository";

export class EndSessionUseCase {
  constructor(private sessionRepository: ISessionRepository) {}

  async execute(sessionId: string, userId: string): Promise<void> {
    const session = await this.sessionRepository.getById(sessionId);
    if (!session) {
      throw new Error("Session not found");
    }

    if (session.userId !== userId) {
      throw new Error("Session does not belong to user");
    }

    if (!session.isActive()) {
      throw new Error("Session is not active");
    }

    await this.sessionRepository.endSession(sessionId, userId);
  }
}
