// src/shared/constants/app.constants.ts
export const APP_CONFIG = {
  name: "Learning Platform",
  version: "2.0.0",
  description: "Adaptive learning platform with spaced repetition",

  // API Configuration
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000",
    timeout: 30000,
    retries: 3,
  },

  // Auth Configuration
  auth: {
    tokenStorageKey: "accessToken",
    refreshTokenKey: "refreshToken",
    tokenExpiration: 3600, // 1 hour in seconds
  },

  // Learning Configuration
  learning: {
    defaultQuestionLimit: 20,
    defaultTimeLimit: 30, // minutes
    maxHints: 3,
    autoProgressToNext: true,
  },

  // Review Configuration
  review: {
    defaultBatchSize: 10,
    maxReviewsPerSession: 100,
    showPredictions: true,
  },

  // UI Configuration
  ui: {
    toastDuration: 5000, // milliseconds
    animationDuration: 300,
    debounceDelay: 300,
  },

  // Analytics
  analytics: {
    trackPageViews: true,
    trackUserEvents: true,
    trackPerformance: true,
  },
};

export const ROUTES = {
  // Public routes
  HOME: "/",
  EXPLORE: "/explore",
  ABOUT: "/about",

  // Auth routes
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",

  // Protected routes
  DASHBOARD: "/dashboard",
  LEARN: "/learn",
  REVIEW: "/review",
  PROGRESS: "/progress",
  CONTENT: "/content",
  SETTINGS: "/settings",
} as const;
