import { eq } from "drizzle-orm";
import { db } from "../../../../shared/database/client.js";
import { bookAuthors } from "../persistence/schemas/book-authors.schema.js";
import type { AuthorBookChecker } from "../../application/ports/author-book-checker.port.js";

export class DrizzleAuthorBookChecker implements AuthorBookChecker {
  async hasBooks(authorId: string): Promise<boolean> {
    const [record] = await db
      .select({ bookId: bookAuthors.bookId })
      .from(bookAuthors)
      .where(eq(bookAuthors.authorId, authorId))
      .limit(1);

    return Boolean(record);
  }
}
