import "dotenv/config";
import { describe, it, expect } from "vitest";
import { randomUUID } from "node:crypto";

import { db } from "../../../../../shared/database/client.js";
import { books } from "../schemas/books.schema.js";
import { bookCopies } from "../schemas/book-copies.schema.js";
import { DrizzleBookCopyRepository } from "./drizzle-book-copy.repository.js";
import { BookCopy } from "../../../domain/aggregates/book-copy/book-copy.entity.js";
import { eq } from "drizzle-orm";

describe("DrizzleBookCopyRepository Integration", () => {
  it("should save a book copy", async () => {
    const repository = new DrizzleBookCopyRepository();

    const bookId = randomUUID();
    const copyId = randomUUID();

    await db.insert(books).values({
      id: bookId,
      title: "Test Book",
      description: "Test Description",
     isbn: randomUUID().replaceAll("-", "").slice(0, 13),
      publishedYear: 2020,
    });

    try {
      const bookCopy = BookCopy.create({
        id: copyId,
        bookId,
        barcode: `BC-${randomUUID()}`,
        status: "AVAILABLE",
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      await repository.save(bookCopy);

      const [savedCopy] = await db
        .select()
        .from(bookCopies)
        .where(eq(bookCopies.id, copyId));

      expect(savedCopy).toBeDefined();
      if (!savedCopy) {
  throw new Error("Saved book copy not found");
}
      expect(savedCopy.barcode).toBe(bookCopy.barcode);
      expect(savedCopy.status).toBe("AVAILABLE");
    } finally {
      await db.delete(bookCopies).where(eq(bookCopies.id, copyId));
      await db.delete(books).where(eq(books.id, bookId));
    }
  });

  
it("should find a book copy by ID", async () => {
  const repository = new DrizzleBookCopyRepository();

  const bookId = randomUUID();
  const copyId = randomUUID();
  const barcode = `BC-${randomUUID()}`;

  await db.insert(books).values({
    id: bookId,
    title: "Test Book",
    description: "Test Description",
    isbn: randomUUID().replaceAll("-", "").slice(0, 13),
    publishedYear: 2020,
  });

  try {
    const bookCopy = BookCopy.create({
      id: copyId,
      bookId,
      barcode,
      status: "AVAILABLE",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await repository.save(bookCopy);

    const result = await repository.findById(copyId);

    expect(result).not.toBeNull();
    expect(result?.id).toBe(copyId);
    expect(result?.barcode).toBe(barcode);
    expect(result?.status).toBe("AVAILABLE");
  } finally {
    await db.delete(bookCopies).where(eq(bookCopies.id, copyId));
    await db.delete(books).where(eq(books.id, bookId));
  }
});

it("should find a book copy by barcode", async () => {
  const repository = new DrizzleBookCopyRepository();

  const bookId = randomUUID();
  const copyId = randomUUID();
  const barcode = `BC-${randomUUID()}`;

  await db.insert(books).values({
    id: bookId,
    title: "Test Book",
    description: "Test Description",
    isbn: randomUUID().replaceAll("-", "").slice(0, 13),
    publishedYear: 2020,
  });

  try {
    const bookCopy = BookCopy.create({
      id: copyId,
      bookId,
      barcode,
      status: "AVAILABLE",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await repository.save(bookCopy);

    const result = await repository.findByBarcode(barcode);

    expect(result).not.toBeNull();
    expect(result?.id).toBe(copyId);
    expect(result?.barcode).toBe(barcode);
  } finally {
    await db.delete(bookCopies).where(eq(bookCopies.id, copyId));
    await db.delete(books).where(eq(books.id, bookId));
  }
});
it("should find all book copies by book ID", async () => {
  const repository = new DrizzleBookCopyRepository();

  const bookId = randomUUID();
  const copyId1 = randomUUID();
  const copyId2 = randomUUID();

  await db.insert(books).values({
    id: bookId,
    title: "Test Book",
    description: "Test Description",
    isbn: randomUUID().replaceAll("-", "").slice(0, 13),
    publishedYear: 2020,
  });

  try {
    const copy1 = BookCopy.create({
      id: copyId1,
      bookId,
      barcode: `BC-${randomUUID()}`,
      status: "AVAILABLE",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const copy2 = BookCopy.create({
      id: copyId2,
      bookId,
      barcode: `BC-${randomUUID()}`,
      status: "BORROWED",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await repository.save(copy1);
    await repository.save(copy2);

    const result = await repository.findByBookId(bookId);

    expect(result).toHaveLength(2);
    expect(result.map((copy) => copy.id)).toContain(copyId1);
    expect(result.map((copy) => copy.id)).toContain(copyId2);
  } finally {
    await db.delete(bookCopies).where(eq(bookCopies.id, copyId1));
    await db.delete(bookCopies).where(eq(bookCopies.id, copyId2));
    await db.delete(books).where(eq(books.id, bookId));
  }
});
});