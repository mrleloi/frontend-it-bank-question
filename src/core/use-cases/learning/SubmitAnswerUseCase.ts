// src/core/use-cases/learning/SubmitAnswerUseCase.ts
import { IQuestionRepository } from "../../domain/repositories/IQuestionRepository";
import { ISessionRepository } from "../../domain/repositories/ISessionRepository";
import { IProgressRepository } from "../../domain/repositories/IProgressRepository";

export interface SubmitAnswerRequest {
  questionId: string;
  sessionId: string;
  answer?: string;
  timeSpentSeconds: number;
  confidenceLevel: number;
  difficultyRating: number;
}

export interface AnswerFeedback {
  isCorrect: boolean;
  correctAnswer?: string;
  explanation?: string;
  timeTaken: number;
  nextReviewDate?: Date;
  newIntervalDays?: number;
  questionsAnsweredToday: number;
  accuracyRate: number;
  streakDays: number;
}

export class SubmitAnswerUseCase {
  constructor(
    private questionRepository: IQuestionRepository,
    private sessionRepository: ISessionRepository,
    private progressRepository: IProgressRepository,
  ) {}

  async execute(
    userId: string,
    request: SubmitAnswerRequest,
  ): Promise<AnswerFeedback> {
    // Get and validate question
    const question = await this.questionRepository.getById(request.questionId);
    if (!question) {
      throw new Error("Question not found");
    }

    // Get and validate session
    const session = await this.sessionRepository.getById(request.sessionId);
    if (!session || session.userId !== userId) {
      throw new Error("Invalid session");
    }

    if (!session.isActive()) {
      throw new Error("Session is not active");
    }

    // Check answer for MCQ questions
    let isCorrect = false;
    if (question.isMCQ() && request.answer) {
      isCorrect = question.checkAnswer(request.answer);
    }

    // Update session metrics
    // This would be handled by the session repository

    // Update progress
    const progress = await this.progressRepository.getFacetProgress(
      userId,
      question.facetId,
    );

    // Return feedback
    return {
      isCorrect,
      correctAnswer: question.getCorrectAnswer() ?? '',
      explanation: question.getExplanation() ?? '',
      timeTaken: request.timeSpentSeconds,
      questionsAnsweredToday: 0, // Would be calculated
      accuracyRate: progress?.accuracyRate || 0,
      streakDays: progress?.currentStreakDays || 0,
    };
  }
}
