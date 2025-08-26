// src/presentation/hooks/api/useProgress.ts
import { useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ProgressRepository } from '../../../infrastructure/api/repositories/ProgressRepository';
import { useAuth } from './useAuth';

const progressRepository = new ProgressRepository();

export const useProgress = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const {
        data: userProgress,
        isLoading: userProgressLoading,
        error: userProgressError,
    } = useQuery({
        queryKey: ['progress', 'user', user?.id],
        queryFn: () => progressRepository.getUserProgress(user!.id),
        enabled: !!user?.id,
    });

    const {
        data: facetProgresses,
        isLoading: facetProgressesLoading,
    } = useQuery({
        queryKey: ['progress', 'facets', user?.id],
        queryFn: () => progressRepository.listFacetProgress(user!.id),
        enabled: !!user?.id,
    });

    const updateFacetProgressMutation = useMutation({
        mutationFn: progressRepository.updateFacetProgress.bind(progressRepository),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['progress'] });
        },
    });

    const getFacetProgress = useCallback(
        async (facetId: string) => {
            if (!user?.id) return null;
            return await progressRepository.getFacetProgress(user.id, facetId);
        },
        [user?.id]
    );

    return {
        userProgress,
        facetProgresses: facetProgresses || [],
        loading: userProgressLoading || facetProgressesLoading,
        error: userProgressError,
        getFacetProgress,
        updateFacetProgress: updateFacetProgressMutation.mutate,
    };
};