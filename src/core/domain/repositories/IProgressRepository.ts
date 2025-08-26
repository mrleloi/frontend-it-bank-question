// src/core/domain/repositories/IProgressRepository.ts
import { UserProgress, FacetProgress } from "../entities/Progress";

export interface IProgressRepository {
  getUserProgress(userId: string): Promise<UserProgress>;
  getFacetProgress(
    userId: string,
    facetId: string,
  ): Promise<FacetProgress | null>;
  listFacetProgress(
    userId: string,
    masteryLevel?: string,
  ): Promise<FacetProgress[]>;
  updateFacetProgress(progress: FacetProgress): Promise<FacetProgress>;
  getStreakInfo(userId: string): Promise<{
    currentStreak: number;
    longestStreak: number;
    lastStudyDate: Date | null;
  }>;
}
