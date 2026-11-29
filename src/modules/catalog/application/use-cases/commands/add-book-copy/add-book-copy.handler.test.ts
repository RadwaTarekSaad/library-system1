import { describe, it, expect, vi } from "vitest";
import { randomUUID } from "node:crypto";

import { AddBookCopyHandler } from "./add-book-copy.handler.js";
import { Book } from "../../../../domain/aggregates/book/book.entity.js";
import type { BookRepository } from "../../../../domain/repositories/book.repository.js";
import type { BookCopyRepository } from "../../../../domain/repositories/book-copy.repository.js";
import { BookCopy } from "../../../../domain/aggregates/book-copy/book-copy.entity.js";
describe("AddBookCopyHandler", () => {
  it("should add a book copy successfully", async () => {
    const bookId = randomUUID();

    const book = Book.create({
      id: bookId,
      title: "Clean Architecture",
      description: "Software architecture book",
      isbn: "9780134494166",
      publishedYear: 2017,
      authorIds: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const bookRepository: BookRepository = {
      save: vi.fn(),
      findById: vi.fn().mockResolvedValue(book),
      findAll: vi.fn(),
      findByISBN: vi.fn(),
      delete: vi.fn(),
    };

    const bookCopyRepository: BookCopyRepository = {
      save: vi.fn(),
      findById: vi.fn(),
      findByBarcode: vi.fn(),
      findByBookId: vi.fn(),
    };

    const handler = new AddBookCopyHandler(
      bookRepository,
      bookCopyRepository
    );

    const result = await handler.execute({
      bookId,
      barcode: "BC-001",
    });

    expect(result.bookId).toBe(bookId);
    expect(result.barcode).toBe("BC-001");
    expect(result.status).toBe("AVAILABLE");

    expect(bookRepository.findById).toHaveBeenCalledWith(bookId);
    expect(bookCopyRepository.save).toHaveBeenCalledWith(result);
  });
  it("should throw 404 if book does not exist", async () => {
  const bookRepository: BookRepository = {
    save: vi.fn(),
    findById: vi.fn().mockResolvedValue(null),
    findAll: vi.fn(),
    findByISBN: vi.fn(),
    delete: vi.fn(),
  };

  const bookCopyRepository: BookCopyRepository = {
    save: vi.fn(),
    findById: vi.fn(),
    findByBarcode: vi.fn(),
    findByBookId: vi.fn(),
  };

  const handler = new AddBookCopyHandler(
    bookRepository,
    bookCopyRepository
  );

  await expect(
    handler.execute({
      bookId: randomUUID(),
      barcode: "BC-002",
    })
  ).rejects.toMatchObject({
    message: "Book not found",
    statusCode: 404,
  });

  expect(bookCopyRepository.save).not.toHaveBeenCalled();
});
it("should throw 409 if barcode already exists", async () => {
  const existingCopy = BookCopy.create({
    id: randomUUID(),
    bookId: randomUUID(),
    barcode: "BC-001",
    status: "AVAILABLE",
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  const bookRepository: BookRepository = {
    save: vi.fn(),
    findById: vi.fn().mockResolvedValue(
      Book.create({
        id: randomUUID(),
        title: "Clean Architecture",
        description: "Test",
        isbn: "9780134494166",
        publishedYear: 2017,
        authorIds: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      })
    ),
    findAll: vi.fn(),
    findByISBN: vi.fn(),
    delete: vi.fn(),
  };

  const bookCopyRepository: BookCopyRepository = {
    save: vi.fn(),
    findById: vi.fn(),
    findByBarcode: vi.fn().mockResolvedValue(existingCopy),
    findByBookId: vi.fn(),
  };

  const handler = new AddBookCopyHandler(
    bookRepository,
    bookCopyRepository
  );

  await expect(
    handler.execute({
      bookId: randomUUID(),
      barcode: "BC-001",
    })
  ).rejects.toMatchObject({
    message: "Barcode already exists",
    statusCode: 409,
  });

  expect(bookCopyRepository.save).not.toHaveBeenCalled();
});
});