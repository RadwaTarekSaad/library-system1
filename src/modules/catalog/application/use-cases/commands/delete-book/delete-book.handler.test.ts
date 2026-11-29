import { describe, it, expect, beforeEach, vi } from "vitest";

import { DeleteBookHandler } from "./delete-book.handler.js";
import type { BookRepository } from "../../../../domain/repositories/book.repository.js";
import type { BookBorrowingChecker } from "../../../ports/book-borrowing-checker.port.js";
import { Book } from "../../../../domain/aggregates/book/book.entity.js";

describe("DeleteBookHandler", () => {
  let handler: DeleteBookHandler;
  let bookRepository: BookRepository;
  let bookBorrowingChecker: BookBorrowingChecker;

  const book = Book.create({
    id: "book-123",
    title: "Clean Architecture",
    description: "Software architecture book",
    isbn: "9780134494166",
    publishedYear: 2017,
    authorIds: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  beforeEach(() => {
    bookRepository = {
      save: vi.fn(),
      findById: vi.fn(),
      findAll: vi.fn(),
      findByISBN: vi.fn(),
      delete: vi.fn(),
    };

    bookBorrowingChecker = {
      hasBorrowingHistory: vi.fn(),
    };

    handler = new DeleteBookHandler(
      bookRepository,
      bookBorrowingChecker
    );
  });

  it("should throw 404 if book does not exist", async () => {
    vi.mocked(bookRepository.findById).mockResolvedValue(null);

    await expect(
      handler.execute({ id: "book-123" })
    ).rejects.toMatchObject({
      message: "Book not found",
      statusCode: 404,
    });

    expect(bookRepository.delete).not.toHaveBeenCalled();
    expect(bookBorrowingChecker.hasBorrowingHistory).not.toHaveBeenCalled();
  });

  it("should throw 409 if book has borrowing history", async () => {
    vi.mocked(bookRepository.findById).mockResolvedValue(book);
    vi.mocked(
      bookBorrowingChecker.hasBorrowingHistory
    ).mockResolvedValue(true);

    await expect(
      handler.execute({ id: "book-123" })
    ).rejects.toMatchObject({
      statusCode: 409,
    });

    expect(bookRepository.delete).not.toHaveBeenCalled();
  });

  it("should delete book if it has no borrowing history", async () => {
    vi.mocked(bookRepository.findById).mockResolvedValue(book);
    vi.mocked(
      bookBorrowingChecker.hasBorrowingHistory
    ).mockResolvedValue(false);

    await handler.execute({ id: "book-123" });

    expect(bookRepository.delete).toHaveBeenCalledWith("book-123");
  });

  it("should check borrowing history using the correct book ID", async () => {
    vi.mocked(bookRepository.findById).mockResolvedValue(book);
    vi.mocked(
      bookBorrowingChecker.hasBorrowingHistory
    ).mockResolvedValue(false);

    await handler.execute({ id: "book-123" });

    expect(
      bookBorrowingChecker.hasBorrowingHistory
    ).toHaveBeenCalledWith("book-123");
  });
});