// src/core/use-cases/learning/GetNextQuestionUseCase.ts
import { IQuestionRepository } from "../../domain/repositories/IQuestionRepository";
import { ISessionRepository } from "../../domain/repositories/ISessionRepository";
import { Question } from "../../domain/entities/Question";

export interface GetNextQuestionRequest {
  userId: string;
  sessionId: string;
  facetId?: string;
  preferReview?: boolean;
}

export class GetNextQuestionUseCase {
  constructor(
    private questionRepository: IQuestionRepository,
    private sessionRepository: ISessionRepository,
  ) {}

  async execute(request: GetNextQuestionRequest): Promise<Question | null> {
    // Get and validate session
    const session = await this.sessionRepository.getById(request.sessionId);
    if (!session) {
      throw new Error("Session not found");
    }

    if (session.userId !== request.userId) {
      throw new Error("Session does not belong to user");
    }

    if (!session.isActive()) {
      throw new Error("Session is not active");
    }

    if (session.isExpired()) {
      throw new Error("Session has expired");
    }

    // Check if session should be completed
    if (session.shouldComplete()) {
      await this.sessionRepository.endSession(session.id, request.userId);
      return null;
    }

    // Get next question from queue
    if (session.questionQueue.length > 0) {
      const nextQuestionId = session.questionQueue[0];
      const question = await this.questionRepository.getById(nextQuestionId);

      if (question) {
        return question;
      }
    }

    // If no questions in queue, get random questions
    const facetId = request.facetId || session.facetId;
    if (facetId) {
      const randomQuestions = await this.questionRepository.getRandomQuestions(
        facetId,
        10, // Get 10 questions to populate queue
      );

      if (randomQuestions.length > 0) {
        // Update session with new questions (this would be handled by session repository)
        return randomQuestions[0];
      }
    }

    return null;
  }
}
