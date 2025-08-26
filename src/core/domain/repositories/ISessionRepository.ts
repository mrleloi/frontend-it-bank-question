// src/core/domain/repositories/ISessionRepository.ts
import { LearningSession } from "../entities/Session";

export interface StartSessionRequest {
  facetId?: string;
  questionLimit?: number;
  timeLimitMinutes?: number;
  questionTypes?: string[];
  difficultyMin?: number;
  difficultyMax?: number;
}

export interface ISessionRepository {
  create(
    userId: string,
    request: StartSessionRequest,
  ): Promise<LearningSession>;
  getById(id: string): Promise<LearningSession | null>;
  getCurrentSession(userId: string): Promise<LearningSession | null>;
  update(session: LearningSession): Promise<LearningSession>;
  endSession(sessionId: string, userId: string): Promise<void>;
}
