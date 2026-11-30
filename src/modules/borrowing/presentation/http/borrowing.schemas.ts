import { z } from "zod";

export const borrowBookSchema = z.object({
  userId: z.string().uuid("Invalid user ID"),
  bookCopyId: z.string().uuid("Invalid book copy ID"),
});