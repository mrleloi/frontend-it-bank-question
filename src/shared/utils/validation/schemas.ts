// src/shared/utils/validation/schemas.ts
import { z } from "zod";

export const loginSchema = z.object({
  usernameOrEmail: z
    .string()
    .min(1, "Username or email is required")
    .max(255, "Too long"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

export const registerSchema = z.object({
  email: z.string().email("Invalid email format").max(255, "Email too long"),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(50, "Username must be less than 50 characters")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers, and underscores",
    ),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/(?=.*[a-z])/, "Password must contain at least one lowercase letter")
    .regex(/(?=.*[A-Z])/, "Password must contain at least one uppercase letter")
    .regex(/(?=.*\d)/, "Password must contain at least one digit"),
  fullName: z.string().max(255, "Name too long").optional(),
  timezone: z.string().optional(),
  language: z.string().optional(),
});

export const startSessionSchema = z.object({
  facetId: z.string().uuid().optional(),
  questionLimit: z.number().positive().optional(),
  timeLimitMinutes: z.number().positive().optional(),
  questionTypes: z.array(z.string()).optional(),
  difficultyMin: z.number().min(1).max(5).optional(),
  difficultyMax: z.number().min(1).max(5).optional(),
});
