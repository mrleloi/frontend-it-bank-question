// src/shared/config/env.ts
export const ENV = {
  NODE_ENV: process.env.NODE_ENV || "development",
  API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000",
  GA_TRACKING_ID: process.env.NEXT_PUBLIC_GA_ID,
  SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN,
  APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION || "2.0.0",
} as const;

export const isDevelopment = ENV.NODE_ENV === "development";
export const isProduction = ENV.NODE_ENV === "production";
export const isTest = ENV.NODE_ENV === "test";
