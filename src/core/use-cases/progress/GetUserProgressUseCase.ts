// src/core/use-cases/progress/GetUserProgressUseCase.ts
import { IProgressRepository } from '../../domain/repositories/IProgressRepository';
import { UserProgress } from '../../domain/entities/Progress';

export class GetUserProgressUseCase {
    constructor(private progressRepository: IProgressRepository) {}

    async execute(userId: string): Promise<UserProgress> {
        if (!userId?.trim()) {
            throw new Error('User ID is required');
        }

        try {
            return await this.progressRepository.getUserProgress(userId);
        } catch (error) {
            throw new Error('Failed to get user progress');
        }
    }
}