// src/core/domain/repositories/IQuestionRepository.ts
import { Question } from "../entities/Question";
import { QuestionType, DifficultyLevel } from "../value-objects";

export interface QuestionFilters {
  facetId?: string;
  questionType?: QuestionType;
  difficulty?: DifficultyLevel;
  tags?: string[];
}

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface IQuestionRepository {
  getById(id: string): Promise<Question | null>;
  getByIds(ids: string[]): Promise<Question[]>;
  getByFacet(
    facetId: string,
    filters?: QuestionFilters,
    pagination?: PaginationParams,
  ): Promise<PaginatedResult<Question>>;
  getRandomQuestions(
    facetId: string,
    count: number,
    questionType?: QuestionType,
  ): Promise<Question[]>;
  searchQuestions(
    query: string,
    facetId?: string,
    limit?: number,
  ): Promise<Question[]>;
}
