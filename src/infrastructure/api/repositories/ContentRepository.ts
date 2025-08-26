// src/infrastructure/api/repositories/ContentRepository.ts
import {
    IContentRepository,
    ContentTreeRequest,
    ContentTreeResponse
} from '../../../core/domain/repositories/IContentRepository';
import { ContentNode } from '../../../core/domain/entities/ContentNode';
import { ContentLevel } from '../../../core/domain/value-objects';
import { apiClient } from '../client/axiosInstance';

export class ContentRepository implements IContentRepository {
    async getContentTree(request: ContentTreeRequest): Promise<ContentTreeResponse> {
        const params: any = {
            root_level: request.rootLevel,
            max_depth: request.maxDepth,
            include_stats: request.includeStats,
            include_progress: request.includeProgress,
        };

        if (request.rootId) {
            params.root_id = request.rootId;
        }

        if (request.userId) {
            params.user_id = request.userId;
        }

        const response = await apiClient.get<any>('/content/tree', { params });

        return {
            nodes: response.tree.map((node: any) => ContentNode.fromDTO(node)),
            totalTopics: response.summary.total_topics,
            totalFacets: response.summary.total_facets,
            totalQuestions: response.summary.total_questions,
        };
    }

    async getTopics(activeOnly: boolean = true): Promise<ContentNode[]> {
        const params = { active_only: activeOnly };
        const response = await apiClient.get<any>('/content/topics', { params });
        return response.map((item: any) => ContentNode.fromDTO(item));
    }

    async getSubtopics(topicId: string, activeOnly: boolean = true): Promise<ContentNode[]> {
        const params = { active_only: activeOnly };
        const response = await apiClient.get<any>(`/content/topics/${topicId}/subtopics`, { params });
        return response.map((item: any) => ContentNode.fromDTO(item));
    }

    async getLeaves(subtopicId: string, activeOnly: boolean = true): Promise<ContentNode[]> {
        const params = { active_only: activeOnly };
        const response = await apiClient.get<any>(`/content/subtopics/${subtopicId}/leaves`, { params });
        return response.map((item: any) => ContentNode.fromDTO(item));
    }

    async getFacets(leafId: string, activeOnly: boolean = true): Promise<ContentNode[]> {
        const params = { active_only: activeOnly };
        const response = await apiClient.get<any>(`/content/leaves/${leafId}/facets`, { params });
        return response.map((item: any) => ContentNode.fromDTO(item));
    }

    async getFacet(facetId: string): Promise<ContentNode | null> {
        try {
            const response = await apiClient.get<any>(`/content/facets/${facetId}`);
            return ContentNode.fromDTO(response);
        } catch (error) {
            if ((error as any).response?.status === 404) {
                return null;
            }
            throw error;
        }
    }

    async searchContent(
        query: string,
        level?: ContentLevel,
        limit: number = 20
    ): Promise<ContentNode[]> {
        const params: any = { query, limit };
        if (level) {
            params.level = level;
        }

        const response = await apiClient.get<any>('/content/search', { params });
        return response.map((item: any) => ContentNode.fromDTO(item));
    }
}