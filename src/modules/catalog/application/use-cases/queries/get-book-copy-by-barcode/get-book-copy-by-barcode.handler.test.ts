import { describe, it, expect, vi } from "vitest";
import { GetBookCopyByBarcodeHandler } from "./get-book-copy-by-barcode.handler.js";
import type { BookCopyRepository } from "../../../../domain/repositories/book-copy.repository.js";
import { BookCopy } from "../../../../domain/aggregates/book-copy/book-copy.entity.js";

describe("GetBookCopyByBarcodeHandler", () => {
  it("should return a book copy if barcode exists", async () => {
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
      findById: vi.fn(),
      findByBarcode: vi.fn().mockResolvedValue(existingCopy),
      findByBookId: vi.fn(),
    };

    const handler = new GetBookCopyByBarcodeHandler(bookCopyRepository);

    const result = await handler.execute({
      barcode: "BC-001",
    });

    expect(result).toBe(existingCopy);
    expect(bookCopyRepository.findByBarcode).toHaveBeenCalledWith("BC-001");
  });

  it("should return null if barcode does not exist", async () => {
    const bookCopyRepository: BookCopyRepository = {
      save: vi.fn(),
      findById: vi.fn(),
      findByBarcode: vi.fn().mockResolvedValue(null),
      findByBookId: vi.fn(),
    };

    const handler = new GetBookCopyByBarcodeHandler(bookCopyRepository);

    const result = await handler.execute({
      barcode: "BC-999",
    });

    expect(result).toBeNull();
  });
});