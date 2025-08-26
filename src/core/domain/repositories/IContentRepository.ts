// src/core/domain/repositories/IContentRepository.ts
import { ContentNode } from "../entities/ContentNode";
import { ContentLevel } from "../value-objects";

export interface ContentTreeRequest {
  rootLevel: ContentLevel;
  rootId?: string;
  maxDepth: number;
  includeStats: boolean;
  includeProgress: boolean;
  userId?: string;
}

export interface ContentTreeResponse {
  nodes: ContentNode[];
  totalTopics: number;
  totalFacets: number;
  totalQuestions: number;
}

export interface IContentRepository {
  getContentTree(request: ContentTreeRequest): Promise<ContentTreeResponse>;
  getTopics(activeOnly?: boolean): Promise<ContentNode[]>;
  getSubtopics(topicId: string, activeOnly?: boolean): Promise<ContentNode[]>;
  getLeaves(subtopicId: string, activeOnly?: boolean): Promise<ContentNode[]>;
  getFacets(leafId: string, activeOnly?: boolean): Promise<ContentNode[]>;
  getFacet(facetId: string): Promise<ContentNode | null>;
  searchContent(
    query: string,
    level?: ContentLevel,
    limit?: number,
  ): Promise<ContentNode[]>;
}
