// src/core/domain/entities/Question.ts
import {
  QuestionType,
  QuestionSource,
  DifficultyLevel,
} from "../value-objects";

export interface MCQOption {
  key: string;
  text: string;
  isCorrect?: boolean;
  explanation?: string;
}

export interface QuestionMetadata {
  estimatedTimeSeconds?: number;
  tags: string[];
  hints: string[];
  references: string[];
  difficultyExplanation?: string;
  learningObjectives: string[];
  prerequisites: string[];
  aiGenerated: boolean;
  timesAnswered: number;
  averageTimeSeconds?: number;
  successRate?: number;
}

export interface CardInfo {
  state: string;
  dueDate: Date | null;
  easeFactor: number | null;
}

export class Question {
  constructor(
    public readonly id: string,
    public readonly externalId: string,
    public readonly facetId: string,
    public readonly type: QuestionType,
    public readonly questionText: string,
    public readonly difficultyLevel: DifficultyLevel,
    public readonly source: QuestionSource,
    public readonly metadata: QuestionMetadata = {
      tags: [],
      hints: [],
      references: [],
      learningObjectives: [],
      prerequisites: [],
      aiGenerated: false,
      timesAnswered: 0,
    },
    public readonly isActive: boolean = true,
    public readonly options: MCQOption[] = [],
    public readonly sampleAnswer: string | null = null,
    public readonly evaluationCriteria: string | null = null,
    public readonly cardInfo: CardInfo | null = null,
  ) {}

  isMCQ(): boolean {
    return this.type === QuestionType.MCQ;
  }

  getCorrectAnswer(): string | null {
    if (!this.isMCQ()) return null;
    return this.options.find((opt) => opt.isCorrect)?.key || null;
  }

  getExplanation(): string | null {
    if (!this.isMCQ()) return this.sampleAnswer;
    return this.options.find((opt) => opt.isCorrect)?.explanation || null;
  }

  checkAnswer(answer: string): boolean {
    if (!this.isMCQ()) {
      throw new Error("Cannot auto-check non-MCQ questions");
    }
    return answer === this.getCorrectAnswer();
  }

  getEstimatedTime(): number {
    if (this.metadata.estimatedTimeSeconds) {
      return this.metadata.estimatedTimeSeconds;
    }
    const defaults = {
      [QuestionType.MCQ]: 60,
      [QuestionType.THEORY]: 300,
      [QuestionType.SCENARIO]: 600,
    };
    return defaults[this.type];
  }

  static fromDTO(dto: any): Question {
    return new Question(
      dto.id,
      dto.external_id,
      dto.facet_id,
      dto.type as QuestionType,
      dto.question_text,
      dto.difficulty_level as DifficultyLevel,
      dto.source as QuestionSource,
      {
        estimatedTimeSeconds: dto.metadata?.estimated_time_seconds,
        tags: dto.tags || [],
        hints: dto.metadata?.hints || [],
        references: dto.metadata?.references || [],
        difficultyExplanation: dto.metadata?.difficulty_explanation,
        learningObjectives: dto.metadata?.learning_objectives || [],
        prerequisites: dto.metadata?.prerequisites || [],
        aiGenerated: dto.metadata?.ai_generated || false,
        timesAnswered: dto.metadata?.times_answered || 0,
        averageTimeSeconds: dto.metadata?.average_time_seconds,
        successRate: dto.metadata?.success_rate,
      },
      dto.is_active,
      dto.options || [],
      dto.sample_answer,
      dto.evaluation_criteria,
      dto.card_info
        ? {
            state: dto.card_info.state,
            dueDate: dto.card_info.due_date
              ? new Date(dto.card_info.due_date)
              : null,
            easeFactor: dto.card_info.ease_factor,
          }
        : null,
    );
  }
}
