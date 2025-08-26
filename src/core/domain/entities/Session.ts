// src/core/domain/entities/Session.ts
import { SessionStatus } from "../value-objects";

export interface SessionMetrics {
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  totalTimeSeconds: number;
  activeTimeSeconds: number;
  averageTimePerQuestion: number;
  accuracyRate: number;
}

export class LearningSession {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly facetId: string | null,
    public readonly status: SessionStatus,
    public readonly startedAt: Date,
    public readonly endedAt: Date | null,
    public readonly lastActivityAt: Date,
    public readonly metrics: SessionMetrics,
    public readonly questionLimit: number | null = null,
    public readonly timeLimitMinutes: number | null = null,
    public readonly timeRemainingSeconds: number | null = null,
    public readonly questionTypes: string[] = [],
    public readonly difficultyRange: [number, number] = [1, 5],
    public readonly questionQueue: string[] = [],
    public readonly answeredQuestions: string[] = [],
    public readonly currentQuestionId: string | null = null,
  ) {}

  isActive(): boolean {
    return this.status === SessionStatus.ACTIVE;
  }

  isExpired(): boolean {
    if (this.status !== SessionStatus.ACTIVE) return false;
    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
    return this.lastActivityAt < thirtyMinutesAgo;
  }

  hasTimeLimitExceeded(): boolean {
    if (!this.timeLimitMinutes) return false;
    const elapsedMinutes =
      (Date.now() - this.startedAt.getTime()) / (1000 * 60);
    return elapsedMinutes > this.timeLimitMinutes;
  }

  hasQuestionLimitReached(): boolean {
    if (!this.questionLimit) return false;
    return this.answeredQuestions.length >= this.questionLimit;
  }

  shouldComplete(): boolean {
    return (
      this.hasTimeLimitExceeded() ||
      this.hasQuestionLimitReached() ||
      (this.questionQueue.length === 0 && !this.currentQuestionId)
    );
  }

  static fromDTO(dto: any): LearningSession {
    return new LearningSession(
      dto.id,
      dto.user_id,
      dto.facet_id,
      dto.status as SessionStatus,
      new Date(dto.started_at),
      dto.ended_at ? new Date(dto.ended_at) : null,
      new Date(dto.last_activity_at),
      dto.metrics,
      dto.question_limit,
      dto.time_limit_minutes,
      dto.time_remaining_seconds,
      dto.question_types || [],
      dto.difficulty_range || [1, 5],
      dto.question_queue || [],
      dto.answered_questions || [],
      dto.current_question_id,
    );
  }
}
