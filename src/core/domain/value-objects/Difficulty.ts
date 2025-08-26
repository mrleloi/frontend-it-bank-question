// src/core/domain/value-objects/Difficulty.ts
export enum DifficultyLevel {
  VERY_EASY = 1,
  EASY = 2,
  MEDIUM = 3,
  HARD = 4,
  VERY_HARD = 5,
}

export enum DifficultyRating {
  EASY = 1, // "Too easy, I knew it immediately"
  MEDIUM = 2, // "Just right, had to think"
  HARD = 3, // "Difficult, struggled but got it"
  VERY_HARD = 4, // "Too hard, didn't know"
}

export const difficultyLevelLabels: Record<DifficultyLevel, string> = {
  [DifficultyLevel.VERY_EASY]: "Very Easy",
  [DifficultyLevel.EASY]: "Easy",
  [DifficultyLevel.MEDIUM]: "Medium",
  [DifficultyLevel.HARD]: "Hard",
  [DifficultyLevel.VERY_HARD]: "Very Hard",
};

export const difficultyRatingLabels: Record<DifficultyRating, string> = {
  [DifficultyRating.EASY]: "Easy",
  [DifficultyRating.MEDIUM]: "Medium",
  [DifficultyRating.HARD]: "Hard",
  [DifficultyRating.VERY_HARD]: "Very Hard",
};
