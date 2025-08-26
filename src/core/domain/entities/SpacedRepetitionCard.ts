// src/core/domain/entities/SpacedRepetitionCard.ts
import {CardState, DifficultyRating} from "../value-objects";

export interface CardStatistics {
  totalReviews: number;
  totalCorrect: number;
  totalTimeSeconds: number;
  lapses: number;
  lastEaseFactor: number;
  lastIntervalDays: number;
  accuracyRate: number;
  averageTimeSeconds: number;
}

export class SpacedRepetitionCard {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly questionId: string,
    public readonly state: CardState,
    public readonly easeFactor: number,
    public readonly intervalDays: number,
    public readonly dueDate: Date,
    public readonly lastReviewedAt: Date | null,
    public readonly statistics: CardStatistics,
    public readonly learningStep: number = 0,
  ) {}

  canReview(): boolean {
    if (this.state === CardState.SUSPENDED || this.state === CardState.BURIED) {
      return false;
    }
    return Date.now() >= this.dueDate.getTime();
  }

  isOverdue(): boolean {
    if (!this.canReview()) return false;
    const oneDayLater = new Date(this.dueDate.getTime() + 24 * 60 * 60 * 1000);
    return Date.now() > oneDayLater.getTime();
  }

  calculateNextInterval(rating: DifficultyRating): number {
    // Simplified SM-2 algorithm implementation
    if (this.state === CardState.NEW) {
      switch (rating) {
        case DifficultyRating.VERY_HARD:
          return 0; // Review again today
        case DifficultyRating.HARD:
          return 1;
        case DifficultyRating.MEDIUM:
          return 1; // Graduating interval
        case DifficultyRating.EASY:
          return 4; // Easy interval
      }
    }

    // For existing cards, apply ease factor
    const modifier = this.getIntervalModifier(rating);
    let newInterval = Math.floor(
      this.intervalDays * this.easeFactor * modifier,
    );

    if (rating === DifficultyRating.EASY) {
      newInterval = Math.floor(newInterval * 1.3); // Easy bonus
    }

    return Math.min(Math.max(1, newInterval), 36500); // Cap at 100 years
  }

  private getIntervalModifier(rating: DifficultyRating): number {
    switch (rating) {
      case DifficultyRating.EASY:
        return 1.3;
      case DifficultyRating.MEDIUM:
        return 1.0;
      case DifficultyRating.HARD:
        return 0.6;
      case DifficultyRating.VERY_HARD:
        return 0.0;
    }
  }

  static fromDTO(dto: any): SpacedRepetitionCard {
    return new SpacedRepetitionCard(
      dto.id,
      dto.user_id,
      dto.question_id,
      dto.state as CardState,
      dto.ease_factor,
      dto.interval_days,
      new Date(dto.due_date),
      dto.last_reviewed_at ? new Date(dto.last_reviewed_at) : null,
      dto.statistics,
      dto.learning_step,
    );
  }
}
