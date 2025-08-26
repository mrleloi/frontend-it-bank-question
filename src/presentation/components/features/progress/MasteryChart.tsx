// src/presentation/components/features/progress/MasteryChart.tsx
import React from "react";
import {
  MasteryLevel,
  masteryLevelLabels,
  masteryLevelColors,
} from "../../../../core/domain/value-objects";
import { FacetProgress } from "../../../../core/domain/entities/Progress";

interface MasteryChartProps {
  progresses: FacetProgress[];
  title?: string;
  className?: string;
}

export const MasteryChart: React.FC<MasteryChartProps> = ({
  progresses,
  title = "Mastery Overview",
  className,
}) => {
  const masteryDistribution = progresses.reduce(
    (acc, progress) => {
      const level = progress.masteryLevel;
      acc[level] = (acc[level] || 0) + 1;
      return acc;
    },
    {} as Record<MasteryLevel, number>,
  );

  const totalFacets = progresses.length;
  const averageMastery =
    progresses.reduce((sum, p) => sum + p.masteryScore, 0) / totalFacets;

  return (
    <div className={className}>
      <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>

      {/* Average Score */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Overall Mastery</span>
          <span className="text-sm font-medium">
            {averageMastery.toFixed(1)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${Math.min(100, averageMastery)}%` }}
          />
        </div>
      </div>

      {/* Distribution */}
      <div className="space-y-3">
        {Object.values(MasteryLevel).map((level) => {
          const count = masteryDistribution[level] || 0;
          const percentage = totalFacets > 0 ? (count / totalFacets) * 100 : 0;

          return (
            <div key={level} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: masteryLevelColors[level] }}
                />
                <span className="text-sm text-gray-700">
                  {masteryLevelLabels[level]}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">{count}</span>
                <div className="w-20 bg-gray-200 rounded-full h-1.5">
                  <div
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: masteryLevelColors[level],
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
