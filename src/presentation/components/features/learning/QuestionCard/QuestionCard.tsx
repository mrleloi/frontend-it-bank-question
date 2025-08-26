// src/presentation/components/features/learning/QuestionCard/QuestionCard.tsx
import React, { useState, useEffect } from "react";
import {MCQOption, Question} from "@/core/domain/entities/Question.ts";
import {DifficultyRating} from "@/core/domain/value-objects";
import {Card} from "@/components/common/Card/Card.tsx";
import {Button} from "@/components/common/Button/Button.tsx";
import {cn} from "@/shared/utils/helpers/className.ts";

interface QuestionCardProps {
  question: Question;
  onSubmitAnswer: (
    answer: string,
    timeSpent: number,
    rating: DifficultyRating,
  ) => void;
  onRequestHint?: () => void;
  showTimer?: boolean;
  className?: string;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  onSubmitAnswer,
  onRequestHint,
  showTimer = true,
  className,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [textAnswer, setTextAnswer] = useState<string>("");
  const [timeStarted] = useState<number>(Date.now());
  const [timeElapsed, setTimeElapsed] = useState<number>(0);
  const [showDifficultyRating, setShowDifficultyRating] =
    useState<boolean>(false);

  // Update timer every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeElapsed(Date.now() - timeStarted);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeStarted]);

  const formatTime = (milliseconds: number): string => {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${(seconds % 60).toString().padStart(2, "0")}`;
  };

  const handleSubmit = () => {
    if (!selectedAnswer && !textAnswer.trim()) {
      return; // Don't submit empty answers
    }

    setShowDifficultyRating(true);
  };

  const handleDifficultyRating = (rating: DifficultyRating) => {
    const answer = question.isMCQ() ? selectedAnswer : textAnswer;
    const timeSpentSeconds = Math.floor(timeElapsed / 1000);
    onSubmitAnswer(answer, timeSpentSeconds, rating);
  };

  if (showDifficultyRating) {
    return (
      <Card variant="outlined" className={cn("max-w-2xl mx-auto", className)}>
        <div className="text-center">
          <h3 className="text-lg font-medium mb-4">
            How difficult was this question?
          </h3>
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            <Button
              variant="outline"
              onClick={() => handleDifficultyRating(DifficultyRating.EASY)}
              className="h-16 flex flex-col"
            >
              <span className="text-green-600 text-lg">😊</span>
              <span className="text-sm">Easy</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => handleDifficultyRating(DifficultyRating.MEDIUM)}
              className="h-16 flex flex-col"
            >
              <span className="text-blue-600 text-lg">🙂</span>
              <span className="text-sm">Medium</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => handleDifficultyRating(DifficultyRating.HARD)}
              className="h-16 flex flex-col"
            >
              <span className="text-orange-600 text-lg">😐</span>
              <span className="text-sm">Hard</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => handleDifficultyRating(DifficultyRating.VERY_HARD)}
              className="h-16 flex flex-col"
            >
              <span className="text-red-600 text-lg">😰</span>
              <span className="text-sm">Very Hard</span>
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card variant="outlined" className={cn("max-w-2xl mx-auto", className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
            {question.type.toUpperCase()}
          </span>
          <span className="text-sm text-gray-500">
            Difficulty: {question.difficultyLevel}
          </span>
        </div>
        {showTimer && (
          <div className="text-sm font-mono text-gray-600">
            {formatTime(timeElapsed)}
          </div>
        )}
      </div>

      {/* Question */}
      <div className="mb-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">
          {question.questionText}
        </h2>

        {/* MCQ Options */}
        {question.isMCQ() && (
          <div className="space-y-3">
            {question.options.map((option: MCQOption) => (
              <label
                key={option.key}
                className={cn(
                  "flex items-center p-3 rounded-md border cursor-pointer transition-colors",
                  selectedAnswer === option.key
                    ? "bg-blue-50 border-blue-500"
                    : "bg-gray-50 border-gray-200 hover:bg-gray-100",
                )}
              >
                <input
                  type="radio"
                  name="mcq-option"
                  value={option.key}
                  checked={selectedAnswer === option.key}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                  className="mr-3 text-blue-600 focus:ring-blue-500"
                />
                <span className="font-medium mr-2">{option.key}.</span>
                <span>{option.text}</span>
              </label>
            ))}
          </div>
        )}

        {/* Text Answer for Theory/Scenario */}
        {!question.isMCQ() && (
          <textarea
            value={textAnswer}
            onChange={(e) => setTextAnswer(e.target.value)}
            placeholder="Enter your answer..."
            className="w-full h-32 p-3 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500"
          />
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <div className="flex space-x-2">
          {onRequestHint && question.metadata.hints.length > 0 && (
            <Button variant="ghost" size="sm" onClick={onRequestHint}>
              💡 Hint
            </Button>
          )}
        </div>
        <Button
          onClick={handleSubmit}
          disabled={!selectedAnswer && !textAnswer.trim()}
        >
          Submit Answer
        </Button>
      </div>
    </Card>
  );
};
