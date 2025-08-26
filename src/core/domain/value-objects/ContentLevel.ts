// src/core/domain/value-objects/ContentLevel.ts
export enum ContentLevel {
  TOPIC = "topic", // e.g., backend_nodejs
  SUBTOPIC = "subtopic", // e.g., api
  LEAF = "leaf", // e.g., protocols
  FACET = "facet", // e.g., graphql
}

export const contentLevelLabels: Record<ContentLevel, string> = {
  [ContentLevel.TOPIC]: "Topic",
  [ContentLevel.SUBTOPIC]: "Subtopic",
  [ContentLevel.LEAF]: "Leaf",
  [ContentLevel.FACET]: "Facet",
};

export interface ContentPath {
  topic: string;
  subtopic?: string;
  leaf?: string;
  facet?: string;
}

export function parseContentPath(pathString: string): ContentPath {
  const parts = pathString.split("__");
  return {
    topic: parts[0],
    subtopic: parts[1],
    leaf: parts[2],
    facet: parts[3],
  };
}

export function buildContentPath(path: ContentPath): string {
  const parts = [path.topic];
  if (path.subtopic) parts.push(path.subtopic);
  if (path.leaf) parts.push(path.leaf);
  if (path.facet) parts.push(path.facet);
  return parts.join("__");
}
