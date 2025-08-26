// src/infrastructure/cache/queryKeys.ts
export const queryKeys = {
    // Auth
    auth: {
        user: ['auth', 'user'] as const,
    },

    // Content
    content: {
        all: ['content'] as const,
        tree: (params: any) => [...queryKeys.content.all, 'tree', params] as const,
        topics: () => [...queryKeys.content.all, 'topics'] as const,
        subtopics: (topicId: string) => [...queryKeys.content.all, 'subtopics', topicId] as const,
        facet: (facetId: string) => [...queryKeys.content.all, 'facet', facetId] as const,
        search: (query: string) => [...queryKeys.content.all, 'search', query] as const,
    },

    // Questions
    questions: {
        all: ['questions'] as const,
        byId: (id: string) => [...queryKeys.questions.all, id] as const,
        byFacet: (facetId: string, params?: any) =>
            [...queryKeys.questions.all, 'facet', facetId, params] as const,
        random: (facetId: string, params?: any) =>
            [...queryKeys.questions.all, 'random', facetId, params] as const,
    },

    // Progress
    progress: {
        all: ['progress'] as const,
        user: (userId: string) => [...queryKeys.progress.all, 'user', userId] as const,
        facets: (userId: string) => [...queryKeys.progress.all, 'facets', userId] as const,
        facet: (userId: string, facetId: string) =>
            [...queryKeys.progress.all, 'facet', userId, facetId] as const,
        streak: (userId: string) => [...queryKeys.progress.all, 'streak', userId] as const,
    },

    // Review
    review: {
        all: ['review'] as const,
        dueCards: (userId: string) => [...queryKeys.review.all, 'due', userId] as const,
        forecast: (userId: string, days: number) =>
            [...queryKeys.review.all, 'forecast', userId, days] as const,
    },

    // Session
    session: {
        all: ['session'] as const,
        current: (userId: string) => [...queryKeys.session.all, 'current', userId] as const,
        byId: (sessionId: string) => [...queryKeys.session.all, sessionId] as const,
    },
} as const;
