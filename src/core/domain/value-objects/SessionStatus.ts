// src/core/domain/value-objects/SessionStatus.ts
export enum SessionStatus {
  ACTIVE = "active",
  PAUSED = "paused",
  COMPLETED = "completed",
  ABANDONED = "abandoned",
}

export const sessionStatusLabels: Record<SessionStatus, string> = {
  [SessionStatus.ACTIVE]: "Active",
  [SessionStatus.PAUSED]: "Paused",
  [SessionStatus.COMPLETED]: "Completed",
  [SessionStatus.ABANDONED]: "Abandoned",
};
