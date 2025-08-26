// src/presentation/components/features/content/ContentTree.tsx
import React, { useState } from "react";
import { ContentNode } from "../../../../core/domain/entities/ContentNode";
import { ContentLevel } from "../../../../core/domain/value-objects";
import { Card } from "../../common/Card/Card";

interface ContentTreeProps {
  nodes: ContentNode[];
  onNodeSelect?: (node: ContentNode) => void;
  selectedNodeId?: string;
  expandedNodeIds?: Set<string>;
  onToggleExpand?: (nodeId: string) => void;
  className?: string;
}

export const ContentTree: React.FC<ContentTreeProps> = ({
  nodes,
  onNodeSelect,
  selectedNodeId,
  expandedNodeIds = new Set(),
  onToggleExpand,
  className,
}) => {
  const [localExpandedIds, setLocalExpandedIds] = useState<Set<string>>(
    new Set(),
  );

  const isExpanded = (nodeId: string) =>
    expandedNodeIds.has(nodeId) || localExpandedIds.has(nodeId);

  const toggleExpand = (nodeId: string) => {
    if (onToggleExpand) {
      onToggleExpand(nodeId);
    } else {
      setLocalExpandedIds((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(nodeId)) {
          newSet.delete(nodeId);
        } else {
          newSet.add(nodeId);
        }
        return newSet;
      });
    }
  };

  const getNodeIcon = (level: ContentLevel) => {
    const icons = {
      [ContentLevel.TOPIC]: "📚",
      [ContentLevel.SUBTOPIC]: "📖",
      [ContentLevel.LEAF]: "📄",
      [ContentLevel.FACET]: "💎",
    };
    return icons[level];
  };

  const renderNode = (node: ContentNode, depth = 0) => {
    const hasChildren = node.level !== ContentLevel.FACET;
    const expanded = isExpanded(node.id);

    return (
      <div key={node.id} style={{ marginLeft: `${depth * 20}px` }}>
        <div
          className={`flex items-center p-2 rounded cursor-pointer hover:bg-gray-50 transition-colors ${
            selectedNodeId === node.id
              ? "bg-blue-50 border-l-4 border-blue-500"
              : ""
          }`}
          onClick={() => onNodeSelect?.(node)}
        >
          {hasChildren && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleExpand(node.id);
              }}
              className="mr-2 p-1 hover:bg-gray-200 rounded"
            >
              <svg
                className={`w-4 h-4 transition-transform ${
                  expanded ? "rotate-90" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}

          <span className="mr-2">{getNodeIcon(node.level)}</span>

          <div className="flex-1 min-w-0">
            <div className="font-medium text-gray-900 truncate">
              {node.name}
            </div>
            <div className="text-sm text-gray-500">
              {node.totalQuestions} questions
            </div>
          </div>

          {node.averageMastery > 0 && (
            <div className="ml-2 text-xs bg-gray-100 px-2 py-1 rounded">
              {node.averageMastery.toFixed(0)}%
            </div>
          )}
        </div>

        {expanded && hasChildren && (
          <div className="mt-1">
            {/* Children would be rendered here recursively */}
          </div>
        )}
      </div>
    );
  };

  return (
    <Card variant="outlined" className={className}>
      <div className="max-h-96 overflow-y-auto">
        {nodes.map((node) => renderNode(node))}
      </div>
    </Card>
  );
};
