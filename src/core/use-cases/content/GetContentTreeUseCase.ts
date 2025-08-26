// src/core/use-cases/content/GetContentTreeUseCase.ts
import { IContentRepository, ContentTreeRequest, ContentTreeResponse } from '../../domain/repositories/IContentRepository';

export class GetContentTreeUseCase {
    constructor(private contentRepository: IContentRepository) {}

    async execute(request: ContentTreeRequest): Promise<ContentTreeResponse> {
        // Validate request
        if (!request.rootLevel) {
            throw new Error('Root level is required');
        }

        if (request.maxDepth < 1 || request.maxDepth > 4) {
            throw new Error('Max depth must be between 1 and 4');
        }

        if (request.includeProgress && !request.userId) {
            throw new Error('User ID is required when including progress');
        }

        try {
            return await this.contentRepository.getContentTree(request);
        } catch (error) {
            throw new Error('Failed to get content tree');
        }
    }
}