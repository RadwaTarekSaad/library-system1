import "dotenv/config";
import { describe, it, expect } from "vitest";
import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";

import { DrizzleBookRepository } from "./drizzle-book.repository.js";
import { Book } from "../../../domain/aggregates/book/book.entity.js";
import { db } from "../../../../../shared/database/client.js";
import { books } from "../schemas/books.schema.js";
import { authors } from "../schemas/authors.schema.js";
import { bookAuthors } from "../schemas/book-authors.schema.js";

describe("DrizzleBookRepository Integration", () => {
  it("should return all books", async () => {
    const repository = new DrizzleBookRepository();

    const firstId = randomUUID();
    const secondId = randomUUID();

    const firstBook = Book.create({
      id: firstId,
      title: "First Test Book",
      description: "First book",
      isbn: `T${firstId.slice(0, 19)}`,
      publishedYear: 2024,
      authorIds: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const secondBook = Book.create({
      id: secondId,
      title: "Second Test Book",
      description: "Second book",
      isbn: `T${secondId.slice(0, 19)}`,
      publishedYear: 2025,
      authorIds: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    try {
      await repository.save(firstBook);
      await repository.save(secondBook);

      const result = await repository.findAll();

      expect(result.length).toBeGreaterThanOrEqual(2);
      expect(result.some((book) => book.id === firstId)).toBe(true);
      expect(result.some((book) => book.id === secondId)).toBe(true);
    } finally {
      await db.delete(books).where(eq(books.id, firstId));
      await db.delete(books).where(eq(books.id, secondId));
    }
  });

  it("should find a book by ISBN", async () => {
    const repository = new DrizzleBookRepository();

    const id = randomUUID();
    const isbn = `T${id.slice(0, 19)}`;

    const book = Book.create({
      id,
      title: "ISBN Search Test",
      description: "Testing findByISBN",
      isbn,
      publishedYear: 2024,
      authorIds: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    try {
      await repository.save(book);

      const result = await repository.findByISBN(isbn);

      expect(result).not.toBeNull();
      expect(result?.id).toBe(id);
      expect(result?.isbn).toBe(isbn);
    } finally {
      await db.delete(books).where(eq(books.id, id));
    }
  });

  it("should save a book and retrieve it by ID", async () => {
    const repository = new DrizzleBookRepository();

    const id = randomUUID();

    const book = Book.create({
      id,
      title: "Integration Test Book",
      description: "Testing PostgreSQL integration",
      isbn: `T${id.slice(0, 19)}`,
      publishedYear: 2024,
      authorIds: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    try {
      await repository.save(book);

      const savedBook = await repository.findById(id);

      expect(savedBook).not.toBeNull();
      expect(savedBook?.id).toBe(id);
      expect(savedBook?.title).toBe("Integration Test Book");
      expect(savedBook?.isbn).toBe(`T${id.slice(0, 19)}`);
    } finally {
      await db.delete(books).where(eq(books.id, id));
    }
  });


  it("should update a book and persist the changes", async () => {
    const repository = new DrizzleBookRepository();

    const id = randomUUID();
    const createdAt = new Date("2024-01-01T00:00:00.000Z");

    const book = Book.create({
      id,
      title: "Original Book Title",
      description: "Original description",
      isbn: `T${id.slice(0, 19)}`,
      publishedYear: 2024,
      authorIds: [],
      createdAt,
      updatedAt: createdAt,
    });

    try {
      await repository.save(book);

      book.update({
        title: "Updated Book Title",
        description: "Updated description",
      });

      await repository.save(book);

      const updatedBook = await repository.findById(id);

      expect(updatedBook).not.toBeNull();
      expect(updatedBook?.title).toBe("Updated Book Title");
      expect(updatedBook?.description).toBe("Updated description");
      expect(updatedBook?.createdAt.getTime()).toBe(createdAt.getTime());
      expect(updatedBook?.updatedAt.getTime()).toBeGreaterThan(
        createdAt.getTime()
      );
    } finally {
      await db.delete(books).where(eq(books.id, id));
    }
  });
it("should delete a book", async () => {
  const repository = new DrizzleBookRepository();
  const id = randomUUID();

  const book = Book.create({
    id,
    title: "Book To Delete",
    description: "Testing delete operation",
    isbn: `T${id.slice(0, 19)}`,
    publishedYear: 2024,
    authorIds: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  try {
    await repository.save(book);

    await repository.delete(id);

    const deletedBook = await repository.findById(id);

    expect(deletedBook).toBeNull();
  } finally {
    await db.delete(books).where(eq(books.id, id));
  }
});



it("should save and retrieve a book with its authors", async () => {
  const repository = new DrizzleBookRepository();

  const bookId = randomUUID();
  const authorId1 = randomUUID();
  const authorId2 = randomUUID();

  const now = new Date();

  const book = Book.create({
    id: bookId,
    title: "Clean Architecture",
    description: "Software architecture book",
    isbn: `T${bookId.slice(0, 19)}`,
    publishedYear: 2017,
    authorIds: [authorId1, authorId2],
    createdAt: now,
    updatedAt: now,
  });

  try {
    await db.insert(authors).values([
      {
        id: authorId1,
        name: "Robert C. Martin",
        biography: "Software engineer",
      },
      {
        id: authorId2,
        name: "Another Author",
        biography: "Software author",
      },
    ]);

    await repository.save(book);

    const result = await repository.findById(bookId);

    expect(result).not.toBeNull();
    expect(result?.authorIds).toHaveLength(2);
    expect(result?.authorIds).toContain(authorId1);
    expect(result?.authorIds).toContain(authorId2);
  } finally {
    await db
      .delete(bookAuthors)
      .where(eq(bookAuthors.bookId, bookId));

    await db.delete(books).where(eq(books.id, bookId));

    await db.delete(authors).where(eq(authors.id, authorId1));
    await db.delete(authors).where(eq(authors.id, authorId2));
  }
});


it("should return author IDs when finding books by ISBN and findAll", async () => {
  const repository = new DrizzleBookRepository();

  const bookId = randomUUID();
  const authorId = randomUUID();
  const isbn = `T${bookId.slice(0, 19)}`;

  const now = new Date();

  const book = Book.create({
    id: bookId,
    title: "Testing Book Queries",
    description: "Testing author relationships",
    isbn,
    publishedYear: 2024,
    authorIds: [authorId],
    createdAt: now,
    updatedAt: now,
  });

  try {
    await db.insert(authors).values({
      id: authorId,
      name: "Test Author",
      biography: "Test biography",
    });

    await repository.save(book);

    // Test findByISBN
    const bookByISBN = await repository.findByISBN(isbn);

    expect(bookByISBN?.authorIds).toContain(authorId);

    // Test findAll
    const allBooks = await repository.findAll();
    const foundBook = allBooks.find((item) => item.id === bookId);

    expect(foundBook).toBeDefined();
    expect(foundBook?.authorIds).toContain(authorId);
  } finally {
    await db.delete(bookAuthors).where(eq(bookAuthors.bookId, bookId));
    await db.delete(books).where(eq(books.id, bookId));
    await db.delete(authors).where(eq(authors.id, authorId));
  }
});
it("should replace book authors when updating relationships", async () => {
  const repository = new DrizzleBookRepository();

  const bookId = randomUUID();
  const authorId1 = randomUUID();
  const authorId2 = randomUUID();
  const authorId3 = randomUUID();

  const now = new Date();

  const book = Book.create({
    id: bookId,
    title: "Relationship Update Test",
    description: "Testing relationship updates",
    isbn: `T${bookId.slice(0, 19)}`,
    publishedYear: 2024,
    authorIds: [authorId1, authorId2],
    createdAt: now,
    updatedAt: now,
  });

  try {
    await db.insert(authors).values([
      {
        id: authorId1,
        name: "Author One",
        biography: "First author",
      },
      {
        id: authorId2,
        name: "Author Two",
        biography: "Second author",
      },
      {
        id: authorId3,
        name: "Author Three",
        biography: "Third author",
      },
    ]);

    await repository.save(book);

    book.update({
      authorIds: [authorId3],
    });

    await repository.save(book);

    const updatedBook = await repository.findById(bookId);

    expect(updatedBook?.authorIds).toEqual([authorId3]);
    expect(updatedBook?.authorIds).not.toContain(authorId1);
    expect(updatedBook?.authorIds).not.toContain(authorId2);
  } finally {
    await db.delete(bookAuthors).where(eq(bookAuthors.bookId, bookId));
    await db.delete(books).where(eq(books.id, bookId));

    await db.delete(authors).where(eq(authors.id, authorId1));
    await db.delete(authors).where(eq(authors.id, authorId2));
    await db.delete(authors).where(eq(authors.id, authorId3));
  }
});


it("should delete a book and its author relationships", async () => {
  const repository = new DrizzleBookRepository();

  const authorId = randomUUID();
  const bookId = randomUUID();

  try {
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

    await db.insert(bookAuthors).values({
      bookId,
      authorId,
    });

    await repository.delete(bookId);

    const remainingBook = await db
      .select()
      .from(books)
      .where(eq(books.id, bookId));

    const remainingRelationship = await db
      .select()
      .from(bookAuthors)
      .where(eq(bookAuthors.bookId, bookId));

    expect(remainingBook).toHaveLength(0);
    expect(remainingRelationship).toHaveLength(0);
  } finally {
    await db.delete(bookAuthors).where(eq(bookAuthors.bookId, bookId));
    await db.delete(books).where(eq(books.id, bookId));
    await db.delete(authors).where(eq(authors.id, authorId));
  }
});


});
