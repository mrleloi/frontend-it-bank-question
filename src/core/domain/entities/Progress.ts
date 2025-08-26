// src/core/domain/entities/Progress.ts
import { MasteryLevel } from "../value-objects";

export interface FacetProgressData {
  facetId: string;
  facetName: string;
  totalQuestions: number;
  seenQuestions: number;
  masteredQuestions: number;
  completionPercentage: number;
  masteryScore: number;
  masteryLevel: MasteryLevel;
  accuracyRate: number;
  currentStreakDays: number;
  lastActivityAt: Date | null;
}

export class FacetProgress {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly facetId: string,
    public readonly totalQuestions: number = 0,
    public readonly seenQuestions: number = 0,
    public readonly masteredQuestions: number = 0,
    public readonly masteryScore: number = 0,
    public readonly lastActivityAt: Date | null = null,
    public readonly totalTimeSpentSeconds: number = 0,
    public readonly accuracyRate: number = 0,
    public readonly averageResponseTime: number = 0,
    public readonly difficultyComfort: number = 3,
    public readonly currentStreakDays: number = 0,
    public readonly longestStreakDays: number = 0,
    public readonly lastStreakDate: Date | null = null,
  ) {}

  get masteryLevel(): MasteryLevel {
    if (this.masteryScore < 20) return MasteryLevel.NOVICE;
    if (this.masteryScore < 40) return MasteryLevel.BEGINNER;
    if (this.masteryScore < 60) return MasteryLevel.INTERMEDIATE;
    if (this.masteryScore < 80) return MasteryLevel.ADVANCED;
    return MasteryLevel.EXPERT;
  }

  get completionPercentage(): number {
    if (this.totalQuestions === 0) return 0;
    return (this.seenQuestions / this.totalQuestions) * 100;
  }

  get masteryPercentage(): number {
    if (this.totalQuestions === 0) return 0;
    return (this.masteredQuestions / this.totalQuestions) * 100;
  }

  isComplete(): boolean {
    return this.seenQuestions >= this.totalQuestions;
  }

  isMastered(): boolean {
    return this.masteryScore >= 80;
  }

  static fromDTO(dto: any): FacetProgress {
    return new FacetProgress(
      dto.id,
      dto.user_id,
      dto.facet_id,
      dto.total_questions,
      dto.seen_questions,
      dto.mastered_questions,
      dto.mastery_score,
      dto.last_activity_at ? new Date(dto.last_activity_at) : null,
      dto.total_time_spent_seconds,
      dto.accuracy_rate,
      dto.average_response_time,
      dto.difficulty_comfort,
      dto.current_streak_days,
      dto.longest_streak_days,
      dto.last_streak_date ? new Date(dto.last_streak_date) : null,
    );
  }
}

export class UserProgress {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly facetProgresses: Map<string, FacetProgress> = new Map(),
    public readonly totalStudyTimeSeconds: number = 0,
    public readonly totalQuestionsAnswered: number = 0,
    public readonly totalCorrectAnswers: number = 0,
    public readonly overallMasteryScore: number = 0,
    public readonly achievementsUnlocked: string[] = [],
    public readonly achievementPoints: number = 0,
    public readonly preferredStudyTime: string | null = null,
    public readonly averageSessionLengthMinutes: number = 0,
    public readonly mostProductiveDay: string | null = null,
  ) {}

  getFacetProgress(facetId: string): FacetProgress | undefined {
    return this.facetProgresses.get(facetId);
  }

  static fromDTO(dto: any): UserProgress {
    const facetProgresses = new Map<string, FacetProgress>();
    if (dto.facet_progresses) {
      Object.entries(dto.facet_progresses).forEach(
        ([facetId, progressData]: [string, any]) => {
          facetProgresses.set(facetId, FacetProgress.fromDTO(progressData));
        },
      );
    }

    return new UserProgress(
      dto.id,
      dto.user_id,
      facetProgresses,
      dto.total_study_time_seconds,
      dto.total_questions_answered,
      dto.total_correct_answers,
      dto.overall_mastery_score,
      dto.achievements_unlocked || [],
      dto.achievement_points,
      dto.preferred_study_time,
      dto.average_session_length_minutes,
      dto.most_productive_day,
    );
  }
}
