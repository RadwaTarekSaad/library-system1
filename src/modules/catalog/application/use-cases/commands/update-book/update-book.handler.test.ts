
import { describe, it, expect, vi, beforeEach } from "vitest";
import { Book } from "../../../../domain/aggregates/book/book.entity.js";
import type { BookRepository } from "../../../../domain/repositories/book.repository.js";
import { UpdateBookHandler } from "./update-book.handler.js";

describe("UpdateBookHandler", () => {
  let bookRepository: BookRepository;
  let handler: UpdateBookHandler;

  const createBook = () =>
    Book.create({
      id: "book-1",
      title: "Clean Architecture",
      description: "A guide to software architecture",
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

    handler = new UpdateBookHandler(bookRepository);
  });

  it("should update a book successfully", async () => {
    const book = createBook();

    vi.mocked(bookRepository.findById).mockResolvedValue(book);
    vi.mocked(bookRepository.save).mockResolvedValue(undefined);

    const result = await handler.execute({
      id: "book-1",
      title: "Clean Architecture Updated",
    });

    expect(result.title).toBe("Clean Architecture Updated");
    expect(bookRepository.save).toHaveBeenCalledWith(book);
  });

  it("should throw 404 when the book does not exist", async () => {
    vi.mocked(bookRepository.findById).mockResolvedValue(null);

    await expect(
      handler.execute({
        id: "non-existing-id",
        title: "Updated Title",
      })
    ).rejects.toMatchObject({
      message: "Book not found",
      statusCode: 404,
    });

    expect(bookRepository.save).not.toHaveBeenCalled();
  });

  it("should throw 409 when the new ISBN belongs to another book", async () => {
    const book = createBook();

    vi.mocked(bookRepository.findById).mockResolvedValue(book);
    vi.mocked(bookRepository.findByISBN).mockResolvedValue(
      createBook()
    );

    await expect(
      handler.execute({
        id: "book-1",
        isbn: "9780000000001",
      })
    ).rejects.toMatchObject({
      message: "A book with this ISBN already exists",
      statusCode: 409,
    });

    expect(bookRepository.save).not.toHaveBeenCalled();
  });
});
