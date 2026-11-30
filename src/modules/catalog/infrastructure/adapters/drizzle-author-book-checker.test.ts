import { randomUUID } from "node:crypto";
import { describe, it, expect } from "vitest";
import { eq } from "drizzle-orm";

import { db } from "../../../../../shared/database/client.js";
import { authors } from "../schemas/authors.schema.js";
import { DrizzleAuthorBookChecker } from "../../adapters/drizzle-author-book-checker.js";
import { books } from "../schemas/books.schema.js";
import { bookAuthors } from "../schemas/book-authors.schema.js";

describe("DrizzleAuthorBookChecker Integration", () => {
  const checker = new DrizzleAuthorBookChecker();

  it("should return false when author has no books", async () => {
    const authorId = randomUUID();

    await db.insert(authors).values({
      id: authorId,
      name: "Test Author",
      biography: "Test biography",
    });

    try {
      const result = await checker.hasBooks(authorId);

      expect(result).toBe(false);
    } finally {
      await db.delete(authors).where(eq(authors.id, authorId));
    }
  });

  it("should return true when author has at least one book", async () => {
    const authorId = randomUUID();
    const bookId = randomUUID();

    await db.insert(authors).values({
      id: authorId,
      name: "Test Author",
      biography: "Test biography",
    });

    await db.insert(books).values({
      id: bookId,
      title: "Test Book",
      description: "Test description",
      isbn: randomUUID().replaceAll("-", "").slice(0, 13),
      publishedYear: 2024,
    });

    try {
      await db.insert(bookAuthors).values({
        bookId,
        authorId,
      });

      const result = await checker.hasBooks(authorId);

      expect(result).toBe(true);
    } finally {
      await db.delete(bookAuthors).where(eq(bookAuthors.authorId, authorId));
      await db.delete(books).where(eq(books.id, bookId));
      await db.delete(authors).where(eq(authors.id, authorId));
    }
  });

  it("should return true when author has multiple books", async () => {
    const authorId = randomUUID();
    const firstBookId = randomUUID();
    const secondBookId = randomUUID();

    await db.insert(authors).values({
      id: authorId,
      name: "Test Author",
      biography: "Test biography",
    });

    await db.insert(books).values([
      {
        id: firstBookId,
        title: "First Test Book",
        description: "First description",
        isbn: randomUUID().replaceAll("-", "").slice(0, 13),
        publishedYear: 2024,
      },
      {
        id: secondBookId,
        title: "Second Test Book",
        description: "Second description",
        isbn: randomUUID().replaceAll("-", "").slice(0, 13),
        publishedYear: 2025,
      },
    ]);

    try {
      await db.insert(bookAuthors).values([
        { bookId: firstBookId, authorId },
        { bookId: secondBookId, authorId },
      ]);

      const result = await checker.hasBooks(authorId);

      expect(result).toBe(true);
    } finally {
      await db.delete(bookAuthors).where(eq(bookAuthors.authorId, authorId));
      await db.delete(books).where(eq(books.id, firstBookId));
      await db.delete(books).where(eq(books.id, secondBookId));
      await db.delete(authors).where(eq(authors.id, authorId));
    }
  });
});
