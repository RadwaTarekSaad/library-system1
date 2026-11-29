
import { describe, it, expect, vi, beforeEach } from "vitest";

import { AddBookHandler } from "./add-book.handler.js";
import type { BookRepository } from "../../../../domain/repositories/book.repository.js";

describe("AddBookHandler", () => {
  let handler: AddBookHandler;
  let bookRepository: BookRepository;

  beforeEach(() => {
    bookRepository = {
      save: vi.fn(),
      findById: vi.fn(),
      findAll: vi.fn(),
      findByISBN: vi.fn(),
      delete: vi.fn(),
    };

    handler = new AddBookHandler(bookRepository);
  });

  it("should add a book successfully", async () => {
    vi.mocked(bookRepository.findByISBN).mockResolvedValue(null);

    const command = {
      title: "Clean Architecture",
      description: "Software architecture book",
      isbn: "9780134494166",
      publishedYear: 2017,
      authorIds: ["author-1"],
    };

    const result = await handler.execute(command);

    expect(result.title).toBe("Clean Architecture");
    expect(bookRepository.save).toHaveBeenCalledOnce();
    expect(bookRepository.findByISBN).toHaveBeenCalledWith(
      command.isbn
    );
  });

  it("should reject duplicate ISBN", async () => {
    vi.mocked(bookRepository.findByISBN).mockResolvedValue({
      id: "book-1",
      title: "Existing Book",
    } as never);

    const command = {
      title: "Another Book",
      description: "Description",
      isbn: "9780134494166",
      publishedYear: 2017,
      authorIds: ["author-1"],
    };

    await expect(handler.execute(command)).rejects.toThrow(
      "A book with this ISBN already exists"
    );

    expect(bookRepository.save).not.toHaveBeenCalled();
  });
});
