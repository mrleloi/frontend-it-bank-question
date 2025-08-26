// src/core/domain/value-objects/MasteryLevel.ts
export enum MasteryLevel {
  NOVICE = "novice", // 0-20% mastery
  BEGINNER = "beginner", // 20-40% mastery
  INTERMEDIATE = "intermediate", // 40-60% mastery
  ADVANCED = "advanced", // 60-80% mastery
  EXPERT = "expert", // 80-100% mastery
}

export const masteryLevelLabels: Record<MasteryLevel, string> = {
  [MasteryLevel.NOVICE]: "Novice",
  [MasteryLevel.BEGINNER]: "Beginner",
  [MasteryLevel.INTERMEDIATE]: "Intermediate",
  [MasteryLevel.ADVANCED]: "Advanced",
  [MasteryLevel.EXPERT]: "Expert",
};

export const masteryLevelColors: Record<MasteryLevel, string> = {
  [MasteryLevel.NOVICE]: "#ef4444", // red-500
  [MasteryLevel.BEGINNER]: "#f97316", // orange-500
  [MasteryLevel.INTERMEDIATE]: "#eab308", // yellow-500
  [MasteryLevel.ADVANCED]: "#22c55e", // green-500
  [MasteryLevel.EXPERT]: "#8b5cf6", // violet-500
};

export function getMasteryLevelFromScore(score: number): MasteryLevel {
  if (score < 20) return MasteryLevel.NOVICE;
  if (score < 40) return MasteryLevel.BEGINNER;
  if (score < 60) return MasteryLevel.INTERMEDIATE;
  if (score < 80) return MasteryLevel.ADVANCED;
  return MasteryLevel.EXPERT;
}
