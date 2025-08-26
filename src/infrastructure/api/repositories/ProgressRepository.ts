// src/infrastructure/api/repositories/ProgressRepository.ts
import {
    IProgressRepository
} from '../../../core/domain/repositories/IProgressRepository';
import { UserProgress, FacetProgress } from '../../../core/domain/entities/Progress';
import { apiClient } from '../client/axiosInstance';

export class ProgressRepository implements IProgressRepository {
    async getUserProgress(userId: string): Promise<UserProgress> {
        const response = await apiClient.get<any>('/progress/user');
        return UserProgress.fromDTO(response);
    }

    async getFacetProgress(userId: string, facetId: string): Promise<FacetProgress | null> {
        try {
            const response = await apiClient.get<any>(`/progress/facet/${facetId}`);
            return FacetProgress.fromDTO(response);
        } catch (error) {
            if ((error as any).response?.status === 404) {
                return null;
            }
            throw error;
        }
    }

    async listFacetProgress(userId: string, masteryLevel?: string): Promise<FacetProgress[]> {
        const params: any = {};
        if (masteryLevel) {
            params.mastery_level = masteryLevel;
        }

        const response = await apiClient.get<any>('/progress/facets', { params });
        return response.map((item: any) => FacetProgress.fromDTO(item));
    }

    async updateFacetProgress(progress: FacetProgress): Promise<FacetProgress> {
        const response = await apiClient.put<any>(`/progress/facets/${progress.facetId}`, {
            total_questions: progress.totalQuestions,
            seen_questions: progress.seenQuestions,
            mastered_questions: progress.masteredQuestions,
            mastery_score: progress.masteryScore,
            total_time_spent_seconds: progress.totalTimeSpentSeconds,
            accuracy_rate: progress.accuracyRate,
            average_response_time: progress.averageResponseTime,
            difficulty_comfort: progress.difficultyComfort,
            current_streak_days: progress.currentStreakDays,
        });

        return FacetProgress.fromDTO(response);
    }

    async getStreakInfo(userId: string): Promise<{
        currentStreak: number;
        longestStreak: number;
        lastStudyDate: Date | null;
    }> {
        const response = await apiClient.get<any>('/progress/streak');
        return {
            currentStreak: response.current_streak,
            longestStreak: response.longest_streak,
            lastStudyDate: response.last_study_date ? new Date(response.last_study_date) : null,
        };
    }
}