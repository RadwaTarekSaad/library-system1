import { describe, it, expect, vi } from "vitest";
import { GetBookCopiesHandler } from "./get-book-copies.handler.js";
import type { BookCopyRepository } from "../../../../domain/repositories/book-copy.repository.js";

describe("GetBookCopiesHandler", () => {
  it("should return all copies of a book", async () => {
    const bookCopyRepository: BookCopyRepository = {
      save: vi.fn(),
      findById: vi.fn(),
      findByBarcode: vi.fn(),
      findByBookId: vi.fn().mockResolvedValue([
        { id: "copy-1" },
        { id: "copy-2" },
      ]),
    };

    const handler = new GetBookCopiesHandler(bookCopyRepository);

    const result = await handler.execute({
      bookId: "book-1",
    });

    expect(result).toHaveLength(2);
    expect(bookCopyRepository.findByBookId).toHaveBeenCalledWith("book-1");
  });
  it("should return an empty array if book has no copies", async () => {
  const bookCopyRepository: BookCopyRepository = {
    save: vi.fn(),
    findById: vi.fn(),
    findByBarcode: vi.fn(),
    findByBookId: vi.fn().mockResolvedValue([]),
  };

  const handler = new GetBookCopiesHandler(bookCopyRepository);

  const result = await handler.execute({
    bookId: "book-1",
  });

  expect(result).toEqual([]);
});
});