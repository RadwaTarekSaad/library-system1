import { z } from "zod";

export const addBookSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Book title is required")
    .max(255, "Book title cannot exceed 255 characters"),

  description: z
    .string()
    .trim()
    .min(1, "Book description is required"),

  isbn: z
    .string()
    .trim()
    .min(1, "ISBN is required")
    .max(20, "ISBN cannot exceed 20 characters"),

  publishedYear: z
    .number()
    .int("Published year must be an integer")
    .min(1, "Invalid published year")
    .max(new Date().getFullYear(), "Published year cannot be in the future"),

  authorIds: z.array(z.string().min(1)),
});

export type AddBookInput = z.infer<typeof addBookSchema>;



export const updateBookSchema = z.object({
  title: z.string().trim().min(1).max(255).optional(),
  description: z.string().trim().min(1).optional(),
  isbn: z.string().trim().min(1).max(20).optional(),
  publishedYear: z
    .number()
    .int()
    .min(1)
    .max(new Date().getFullYear())
    .optional(),
  authorIds: z.array(z.string().min(1)).optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  "At least one field must be provided for update"
);

export type UpdateBookInput = z.infer<typeof updateBookSchema>;
