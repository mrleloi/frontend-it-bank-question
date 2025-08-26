// src/infrastructure/api/repositories/QuestionRepository.ts
import {
  IQuestionRepository,
  QuestionFilters,
  PaginationParams,
  PaginatedResult,
} from "../../../core/domain/repositories/IQuestionRepository";
import { Question } from "../../../core/domain/entities/Question";
import { QuestionType } from "../../../core/domain/value-objects";
import { apiClient } from "../client/axiosInstance";

export class QuestionRepository implements IQuestionRepository {
  async getById(id: string): Promise<Question | null> {
    try {
      const response = await apiClient.get<any>(`/questions/${id}`);
      return Question.fromDTO(response);
    } catch (error) {
      if ((error as any).response?.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async getByIds(ids: string[]): Promise<Question[]> {
    const questions = await Promise.allSettled(
      ids.map((id) => this.getById(id)),
    );

    return questions
      .filter(
        (result): result is PromiseFulfilledResult<Question | null> =>
          result.status === "fulfilled" && result.value !== null,
      )
      .map((result) => result.value!);
  }

  async getByFacet(
    facetId: string,
    filters?: QuestionFilters,
    pagination?: PaginationParams,
  ): Promise<PaginatedResult<Question>> {
    const params: any = {
      facet_id: facetId,
    };

    if (filters) {
      if (filters.questionType) params.question_type = filters.questionType;
      if (filters.difficulty) params.difficulty = filters.difficulty;
    }

    if (pagination) {
      params.page = pagination.page;
      params.page_size = pagination.pageSize;
      if (pagination.sortBy) params.sort_by = pagination.sortBy;
      if (pagination.sortOrder) params.sort_order = pagination.sortOrder;
    }

    const response = await apiClient.get<any>("/questions/", { params });

    return {
      items: response.items.map((item: any) => Question.fromDTO(item)),
      total: response.total,
      page: response.page,
      pageSize: response.page_size,
      totalPages: response.total_pages,
      hasNext: response.has_next,
      hasPrevious: response.has_previous,
    };
  }

  async getRandomQuestions(
    facetId: string,
    count: number,
    questionType?: QuestionType,
  ): Promise<Question[]> {
    const params: any = {
      facet_id: facetId,
      count,
    };

    if (questionType) {
      params.question_type = questionType;
    }

    const response = await apiClient.get<any>("/questions/random", { params });
    return response.map((item: any) => Question.fromDTO(item));
  }

  async searchQuestions(
    query: string,
    facetId?: string,
    limit: number = 20,
  ): Promise<Question[]> {
    const params: any = { query, limit };
    if (facetId) params.facet_id = facetId;

    const response = await apiClient.get<any>("/questions/search", { params });
    return response.map((item: any) => Question.fromDTO(item));
  }
}
