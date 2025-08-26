// src/core/domain/value-objects/UserTypes.ts
export enum UserRole {
  LEARNER = "learner", // Regular learner
  MODERATOR = "moderator", // Can moderate content
  ADMIN = "admin", // Full system access
  GUEST = "guest", // Limited access
}

export enum UserStatus {
  PENDING = "pending", // Awaiting email verification
  ACTIVE = "active", // Active account
  SUSPENDED = "suspended", // Temporarily suspended
  BANNED = "banned", // Permanently banned
  DELETED = "deleted", // Soft deleted
}

export const userRoleLabels: Record<UserRole, string> = {
  [UserRole.LEARNER]: "Learner",
  [UserRole.MODERATOR]: "Moderator",
  [UserRole.ADMIN]: "Administrator",
  [UserRole.GUEST]: "Guest",
};

export const userStatusLabels: Record<UserStatus, string> = {
  [UserStatus.PENDING]: "Pending",
  [UserStatus.ACTIVE]: "Active",
  [UserStatus.SUSPENDED]: "Suspended",
  [UserStatus.BANNED]: "Banned",
  [UserStatus.DELETED]: "Deleted",
};
