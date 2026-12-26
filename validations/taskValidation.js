import { z } from "zod";

const taskStatusEnum = z.enum(["todo", "in_progress", "done"]);

const positiveIntId = (label) =>
  z.coerce.number().int().positive(`Invalid ${label}`);

const createTaskItemSchema = z.object({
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

  status: taskStatusEnum.optional().default("todo"),

  boardId: positiveIntId("boardId").nullable().optional(),
});

// POST /tasks
export const createTaskSchema = z.object({
  body: createTaskItemSchema,
});

// POST /tasks/bulk
export const bulkCreateTasksSchema = z.object({
  body: z.array(createTaskItemSchema).min(1, "Provide at least one task"),
});

// GET /tasks?search=&status=&page=&limit=
export const getAllTasksSchema = z.object({
  query: z.object({
    search: z.string().trim().max(255).optional(),
    status: taskStatusEnum.optional(),
    page: z.coerce
      .number()
      .int()
      .positive("Page must be a positive integer")
      .default(1),
    limit: z.coerce
      .number()
      .int()
      .positive("Limit must be a positive integer")
      .max(100, "Limit cannot exceed 100")
      .default(5),
  }),
});

// GET /tasks/:id & DELETE /tasks/:id
export const taskIdQuerySchema = z.object({
  params: z.object({
    id: positiveIntId("task ID"),
  }),
});

// PATCH /tasks/:id
export const updateTaskSchema = z.object({
  params: z.object({
    id: positiveIntId("task ID"),
  }),
  body: z
    .object({
      title: z
        .string()
        .trim()
        .min(1, "Title cannot be empty")
        .max(255, "Title cannot exceed 255 characters")
        .optional(),
      description: z
        .string()
        .trim()
        .max(255, "Description cannot exceed 255 characters")
        .nullable()
        .optional(),
      status: taskStatusEnum.optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message:
        "At least one field (title, description, or status) must be provided",
    }),
});

// POST /tasks/:id/labels
export const addLabelToTaskSchema = z.object({
  params: z.object({
    id: positiveIntId("task ID"),
  }),
  body: z.object({
    labelId: positiveIntId("labelId"),
  }),
});
