// src/core/domain/value-objects/CardState.ts
export enum CardState {
  NEW = "new", // Never reviewed
  LEARNING = "learning", // In initial learning phase
  REVIEW = "review", // In regular review cycle
  RELEARNING = "relearning", // Failed and needs relearning
  SUSPENDED = "suspended", // Temporarily suspended
  BURIED = "buried", // Buried until next day
}

export const cardStateLabels: Record<CardState, string> = {
  [CardState.NEW]: "New",
  [CardState.LEARNING]: "Learning",
  [CardState.REVIEW]: "Review",
  [CardState.RELEARNING]: "Relearning",
  [CardState.SUSPENDED]: "Suspended",
  [CardState.BURIED]: "Buried",
};
