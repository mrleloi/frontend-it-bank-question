// src/core/domain/entities/User.ts
import {
  UserRole,
  UserStatus,
} from "../value-objects";

export interface UserPreferences {
  theme: "light" | "dark";
  language: string;
  timezone: string;
  emailNotifications: boolean;
  dailyReminder: boolean;
  reminderTime: string;
}

export interface LearningSettings {
  dailyGoal: number;
  reviewInterval: {
    learningSteps: number[];
    graduatingInterval: number;
    easyInterval: number;
    startingEase: number;
    easyBonus: number;
    intervalModifier: number;
    maximumInterval: number;
    leechThreshold: number;
  };
  autoPlayAudio: boolean;
  showTimer: boolean;
  enableHints: boolean;
  difficultyPreference: "adaptive" | "easy" | "medium" | "hard";
}

export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly username: string,
    public readonly fullName: string | null = null,
    public readonly role: UserRole = UserRole.LEARNER,
    public readonly status: UserStatus = UserStatus.PENDING,
    public readonly preferences: UserPreferences = {
      theme: "light",
      language: "en",
      timezone: "UTC",
      emailNotifications: true,
      dailyReminder: true,
      reminderTime: "09:00",
    },
    public readonly learningSettings: LearningSettings = {
      dailyGoal: 20,
      reviewInterval: {
        learningSteps: [1, 10],
        graduatingInterval: 1,
        easyInterval: 4,
        startingEase: 2.5,
        easyBonus: 1.3,
        intervalModifier: 1.0,
        maximumInterval: 36500,
        leechThreshold: 8,
      },
      autoPlayAudio: false,
      showTimer: true,
      enableHints: true,
      difficultyPreference: "adaptive",
    },
    public readonly createdAt: Date = new Date(),
    public readonly lastLoginAt: Date | null = null,
    public readonly emailVerifiedAt: Date | null = null,
    public readonly totalStudyTimeSeconds: number = 0,
    public readonly totalQuestionsAnswered: number = 0,
    public readonly currentStreakDays: number = 0,
    public readonly longestStreakDays: number = 0,
    public readonly achievementPoints: number = 0,
  ) {}

  canLogin(): boolean {
    return this.status === UserStatus.ACTIVE;
  }

  isVerified(): boolean {
    return this.emailVerifiedAt !== null;
  }

  static fromDTO(dto: any): User {
    return new User(
      dto.id,
      dto.email,
      dto.username,
      dto.full_name,
      dto.role as UserRole,
      dto.status as UserStatus,
      dto.preferences,
      dto.learning_settings,
      new Date(dto.created_at),
      dto.last_login_at ? new Date(dto.last_login_at) : null,
      dto.email_verified_at ? new Date(dto.email_verified_at) : null,
      dto.total_study_time_seconds,
      dto.total_questions_answered,
      dto.current_streak_days,
      dto.longest_streak_days,
      dto.achievement_points,
    );
  }
}
