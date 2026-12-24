import { z } from "zod";

const positiveIntId = (label) =>
  z.coerce.number().int().positive(`Invalid ${label}`);

export const createCommentSchema = z.object({
  body: z.object({
    description: z
      .string()
      .trim()
      .min(1)
      .max(255, "Description cannot exceed 255 characters"),
    taskId: positiveIntId("taskId"),
  }),
});

export const commentIdParamSchema = z.object({
  params: z.object({
    id: positiveIntId("comment ID"),
  }),
});
export const taskIdParamSchema = z.object({
  params: z.object({
    id: positiveIntId("Task ID"),
  }),
});

export const updateCommentByIdSchema = z.object({
  params: z.object({ id: positiveIntId("comment ID") }),
  body: z.object({
    description: z
      .string()
      .trim()
      .max(255, "Description cannot exceed 255 characters"),
  }),
});
