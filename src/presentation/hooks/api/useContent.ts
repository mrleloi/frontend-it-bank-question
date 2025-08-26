// src/presentation/hooks/api/useContent.ts
import { useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ContentRepository } from '../../../infrastructure/api/repositories/ContentRepository';
import { ContentTreeRequest } from '../../../core/domain/repositories/IContentRepository';
import { ContentLevel } from '../../../core/domain/value-objects';
import { useAuth } from './useAuth';

const contentRepository = new ContentRepository();

export const useContent = () => {
    const { user } = useAuth();

    const getContentTree = useCallback(
        (request: ContentTreeRequest) => {
            return useQuery({
                queryKey: ['content', 'tree', request],
                queryFn: () => contentRepository.getContentTree(request),
                staleTime: 5 * 60 * 1000, // 5 minutes
            });
        },
        []
    );

    const {
        data: topics,
        isLoading: topicsLoading,
    } = useQuery({
        queryKey: ['content', 'topics'],
        queryFn: () => contentRepository.getTopics(true),
        staleTime: 10 * 60 * 1000, // 10 minutes
    });

    const searchContent = useCallback(
        async (query: string, level?: ContentLevel, limit?: number) => {
            if (!query.trim()) return [];
            return await contentRepository.searchContent(query, level, limit);
        },
        []
    );

    const getFacet = useCallback(
        async (facetId: string) => {
            return await contentRepository.getFacet(facetId);
        },
        []
    );

    return {
        topics: topics || [],
        topicsLoading,
        getContentTree,
        searchContent,
        getFacet,
    };
};