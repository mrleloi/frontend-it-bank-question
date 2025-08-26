// src/shared/config/features.ts
export const FEATURE_FLAGS = {
  // Phase 2 features
  AI_HINTS: false,
  AI_CHAT: false,
  COMMUNITY_FEATURES: false,
  ADVANCED_ANALYTICS: true,

  // UI features
  DARK_MODE: true,
  ANIMATIONS: true,
  SOUND_EFFECTS: false,

  // Learning features
  ADAPTIVE_DIFFICULTY: true,
  GAMIFICATION: true,
  SOCIAL_LEARNING: false,

  // Performance features
  OFFLINE_MODE: false,
  PWA: false,
  CACHING: true,
} as const;

export const isFeatureEnabled = (
  feature: keyof typeof FEATURE_FLAGS,
): boolean => {
  return FEATURE_FLAGS[feature];
};
