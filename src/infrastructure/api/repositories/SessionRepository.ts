// src/infrastructure/api/repositories/SessionRepository.ts
import {
    ISessionRepository,
    StartSessionRequest
} from '../../../core/domain/repositories/ISessionRepository';
import { LearningSession } from '../../../core/domain/entities/Session';
import { apiClient } from '../client/axiosInstance';

export class SessionRepository implements ISessionRepository {
    async create(userId: string, request: StartSessionRequest): Promise<LearningSession> {
        const response = await apiClient.post<any>('/learning/sessions/start', {
            facet_id: request.facetId,
            question_limit: request.questionLimit,
            time_limit_minutes: request.timeLimitMinutes,
            question_types: request.questionTypes,
            difficulty_min: request.difficultyMin,
            difficulty_max: request.difficultyMax,
        });

        return LearningSession.fromDTO(response);
    }

    async getById(id: string): Promise<LearningSession | null> {
        try {
            const response = await apiClient.get<any>(`/learning/sessions/${id}`);
            return LearningSession.fromDTO(response);
        } catch (error) {
            if ((error as any).response?.status === 404) {
                return null;
            }
            throw error;
        }
    }

    async getCurrentSession(userId: string): Promise<LearningSession | null> {
        try {
            const response = await apiClient.get<any>('/learning/sessions/current');
            return response ? LearningSession.fromDTO(response) : null;
        } catch (error) {
            if ((error as any).response?.status === 404) {
                return null;
            }
            throw error;
        }
    }

    async update(session: LearningSession): Promise<LearningSession> {
        const response = await apiClient.put<any>(`/learning/sessions/${session.id}`, {
            // Convert session entity to DTO format
            status: session.status,
            last_activity_at: session.lastActivityAt.toISOString(),
            metrics: session.metrics,
            question_queue: session.questionQueue,
            answered_questions: session.answeredQuestions,
            current_question_id: session.currentQuestionId,
        });

        return LearningSession.fromDTO(response);
    }

    async endSession(sessionId: string, userId: string): Promise<void> {
        await apiClient.post(`/learning/sessions/${sessionId}/end`);
    }
}