// src/core/domain/entities/ContentNode.ts
import { ContentLevel } from "../value-objects";

export class ContentNode {
  constructor(
    public readonly id: string,
    public readonly code: string,
    public readonly name: string,
    public readonly description: string | null,
    public readonly level: ContentLevel,
    public readonly parentId: string | null,
    public readonly orderIndex: number = 0,
    public readonly isActive: boolean = true,
    public readonly totalQuestions: number = 0,
    public readonly totalLearners: number = 0,
    public readonly averageMastery: number = 0,
    public readonly questionTypes: string[] = [],
    public readonly difficultyDistribution: Record<number, number> = {},
  ) {}

  static fromDTO(dto: any): ContentNode {
    return new ContentNode(
      dto.id,
      dto.code,
      dto.name,
      dto.description,
      dto.level as ContentLevel,
      dto.parent_id,
      dto.order_index,
      dto.is_active,
      dto.statistics?.total_questions || 0,
      dto.statistics?.total_learners || 0,
      dto.statistics?.average_mastery || 0,
      dto.question_types || [],
      dto.difficulty_distribution || {},
    );
  }
}
