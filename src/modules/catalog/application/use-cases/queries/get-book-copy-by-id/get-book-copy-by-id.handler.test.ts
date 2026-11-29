import { describe, it, expect, vi } from "vitest";
import { GetBookCopyByIdHandler } from "./get-book-copy-by-id.handler.js";
import type { BookCopyRepository } from "../../../../domain/repositories/book-copy.repository.js";
import { BookCopy } from "../../../../domain/aggregates/book-copy/book-copy.entity.js";

describe("GetBookCopyByIdHandler", () => {
  it("should return a book copy if it exists", async () => {
    const existingCopy = BookCopy.create({
      id: "copy-1",
      bookId: "book-1",
      barcode: "BC-001",
      status: "AVAILABLE",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const bookCopyRepository: BookCopyRepository = {
      save: vi.fn(),
      findById: vi.fn().mockResolvedValue(existingCopy),
      findByBarcode: vi.fn(),
      findByBookId: vi.fn(),
    };

    const handler = new GetBookCopyByIdHandler(bookCopyRepository);

    const result = await handler.execute({
      id: "copy-1",
    });

    expect(result).toBe(existingCopy);
    expect(bookCopyRepository.findById).toHaveBeenCalledWith("copy-1");
  });

  it("should return null if book copy does not exist", async () => {
    const bookCopyRepository: BookCopyRepository = {
      save: vi.fn(),
      findById: vi.fn().mockResolvedValue(null),
      findByBarcode: vi.fn(),
      findByBookId: vi.fn(),
    };

    const handler = new GetBookCopyByIdHandler(bookCopyRepository);

    const result = await handler.execute({
      id: "copy-1",
    });

    expect(result).toBeNull();
  });
});