
import { describe, it, expect, vi, beforeEach } from "vitest";
import { GetBookByIdHandler } from "./get-book-by-id.handler.js";
import type { BookRepository } from "../../../../domain/repositories/book.repository.js";
import { Book } from "../../../../domain/aggregates/book/book.entity.js";

describe("GetBookByIdHandler", () => {
  let bookRepository: BookRepository;
  let handler: GetBookByIdHandler;

  beforeEach(() => {
    bookRepository = {
      save: vi.fn(),
      findById: vi.fn(),
      findAll: vi.fn(),
      findByISBN: vi.fn(),
      delete: vi.fn(),
    };

    handler = new GetBookByIdHandler(bookRepository);
  });

  it("should return a book when it exists", async () => {
    const book = Book.create({
      id: "book-1",
      title: "Clean Architecture",
      description: "A guide to software architecture",
      isbn: "9780134494166",
      publishedYear: 2017,
      authorIds: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    vi.mocked(bookRepository.findById).mockResolvedValue(book);

    const result = await handler.execute("book-1");

    expect(result).toBe(book);
    expect(bookRepository.findById).toHaveBeenCalledWith("book-1");
  });

  it("should throw 404 when the book does not exist", async () => {
    vi.mocked(bookRepository.findById).mockResolvedValue(null);

    await expect(
      handler.execute("non-existing-id")
    ).rejects.toMatchObject({
      message: "Book not found",
      statusCode: 404,
    });
  });
});
