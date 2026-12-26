import { z } from "zod";

const positiveIntId = (label) =>
  z.coerce.number().int().positive(`Invalid ${label}`);

const createLabelSchema = z.object({
  body: z.object({
    title: z
      .string({ required_error: "Title is required" })
      .trim()
      .min(1, "Title cannot be empty")
      .max(255, "Title cannot exceed 255 characters"),

    description: z
      .string()
      .trim()
      .max(255, "Description cannot exceed 255 characters")
      .optional()
      .default(""),
  }),
});

const labelIdParamSchema = z.object({
  params: z.object({
    id: positiveIntId("Task ID"),
  }),
});

const updateLabelByIdSchema = z.object({
  params: z.object({ id: positiveIntId("label ID") }),
  body: z.object({
    title: z
      .string()
      .trim()
      .min(1, "Title cannot be empty")
      .max(255, "Title cannot exceed 255 characters"),
    description: z
      .string()
      .trim()
      .max(255, "Description cannot exceed 255 characters"),
  }),
});

export { createLabelSchema, labelIdParamSchema, updateLabelByIdSchema };
