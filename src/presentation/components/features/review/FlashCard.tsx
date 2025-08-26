// src/presentation/components/features/review/FlashCard.tsx
import React, { useState } from "react";
import { Question } from "../../../../core/domain/entities/Question";
import { SpacedRepetitionCard } from "../../../../core/domain/entities/SpacedRepetitionCard";
import { DifficultyRating } from "../../../../core/domain/value-objects";
import { Card } from "../../common/Card/Card";
import { Button } from "../../common/Button/Button";
import { cn } from "../../../../shared/utils/helpers/className";

interface FlashCardProps {
  question: Question;
  card: SpacedRepetitionCard;
  onReview: (rating: DifficultyRating, timeSpent: number) => void;
  className?: string;
}

export const FlashCard: React.FC<FlashCardProps> = ({
  question,
  card,
  onReview,
  className,
}) => {
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [startTime] = useState<number>(Date.now());

  const handleFlip = () => {
    setIsFlipped(true);
  };

  const handleRating = (rating: DifficultyRating) => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    onReview(rating, timeSpent);
  };

  return (
    <Card variant="outlined" className={cn("max-w-2xl mx-auto", className)}>
      {/* Card Info */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded">
            Review
          </span>
          <span className="text-sm text-gray-500">
            Interval: {card.intervalDays} days
          </span>
        </div>
        <div className="text-sm text-gray-500">
          Ease: {card.easeFactor.toFixed(1)}
        </div>
      </div>

      {/* Question Side */}
      {!isFlipped && (
        <div className="min-h-[200px] flex flex-col justify-center">
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            {question.questionText}
          </h2>

          <div className="text-center">
            <Button onClick={handleFlip} size="lg">
              Show Answer
            </Button>
          </div>
        </div>
      )}

      {/* Answer Side */}
      {isFlipped && (
        <div className="min-h-[200px]">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {question.questionText}
          </h3>

          <div className="bg-gray-50 p-4 rounded-md mb-6">
            <h4 className="font-medium text-gray-700 mb-2">Answer:</h4>
            {question.isMCQ() ? (
              <div className="space-y-2">
                {question.options.find((opt) => opt.isCorrect) && (
                  <p className="text-gray-900">
                    <strong>
                      {question.options.find((opt) => opt.isCorrect)?.key}.
                    </strong>{" "}
                    {question.options.find((opt) => opt.isCorrect)?.text}
                  </p>
                )}
                {question.getExplanation() && (
                  <p className="text-gray-700 text-sm mt-2">
                    <strong>Explanation:</strong> {question.getExplanation()}
                  </p>
                )}
              </div>
            ) : (
              <div className="text-gray-900">
                {question.sampleAnswer || "No sample answer available"}
              </div>
            )}
          </div>

          {/* Rating Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={() => handleRating(DifficultyRating.VERY_HARD)}
              className="h-16 flex flex-col bg-red-50 border-red-200 text-red-700 hover:bg-red-100"
            >
              <span className="text-lg">😰</span>
              <span className="text-sm">Again</span>
              <span className="text-xs text-red-500">&lt; 1 min</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => handleRating(DifficultyRating.HARD)}
              className="h-16 flex flex-col bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100"
            >
              <span className="text-lg">😐</span>
              <span className="text-sm">Hard</span>
              <span className="text-xs text-orange-500">&lt; 6 min</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => handleRating(DifficultyRating.MEDIUM)}
              className="h-16 flex flex-col bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
            >
              <span className="text-lg">🙂</span>
              <span className="text-sm">Good</span>
              <span className="text-xs text-blue-500">
                {card.calculateNextInterval(DifficultyRating.MEDIUM)}d
              </span>
            </Button>
            <Button
              variant="outline"
              onClick={() => handleRating(DifficultyRating.EASY)}
              className="h-16 flex flex-col bg-green-50 border-green-200 text-green-700 hover:bg-green-100"
            >
              <span className="text-lg">😊</span>
              <span className="text-sm">Easy</span>
              <span className="text-xs text-green-500">
                {card.calculateNextInterval(DifficultyRating.EASY)}d
              </span>
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
};
