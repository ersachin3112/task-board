import { z } from "zod";

const positiveIntId = (label) =>
  z.coerce.number().int().positive(`Invalid ${label}`);

// POST /boards
export const createBoardSchema = z.object({
  body: z.object({
    title: z
      .string({ required_error: "Title is required" })
      .trim()
      .min(1, "Board title cannot be empty")
      .max(255, "Board title cannot exceed 255 characters"),
  }),
});

// GET /boards/:id
export const getBoardByIdSchema = z.object({
  params: z.object({
    id: positiveIntId("board ID"),
  }),
});
