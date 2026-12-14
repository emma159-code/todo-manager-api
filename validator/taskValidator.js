import { z } from "zod";

export const createTaskSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, "Title is required"),

    description: z
        .string()
        .optional(),

    priority: z
        .enum(["LOW", "MEDIUM", "HIGH"])
        .optional()
});

export const updateTaskSchema = z.object({
    title: z.string().trim().min(1).optional(),
    description: z.string().optional(),
    completed: z.boolean().optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional()
});