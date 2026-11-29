import { describe, it, expect, vi } from "vitest";
import { DeleteAuthorHandler } from "./delete-author.handler.js";
import type { AuthorRepository } from "../../../../domain/repositories/author.repository.js";
import type { AuthorBookChecker } from "../../../ports/author-book-checker.port.js";
import { Author } from "../../../../domain/aggregates/author/author.entity.js";

describe("DeleteAuthorHandler", () => {
  it("should throw 404 if author does not exist", async () => {
    const repository = {
      findById: vi.fn().mockResolvedValue(null),
      delete: vi.fn(),
    } as unknown as AuthorRepository;

    const checker = {
      hasBooks: vi.fn(),
    } as unknown as AuthorBookChecker;

    const handler = new DeleteAuthorHandler(repository, checker);

    await expect(
      handler.execute({ id: "unknown-id" })
    ).rejects.toMatchObject({
      message: "Author not found",
      statusCode: 404,
    });

    expect(checker.hasBooks).not.toHaveBeenCalled();
    expect(repository.delete).not.toHaveBeenCalled();
  });

  it("should throw 409 if author has associated books", async () => {
    const author = Author.create({
      id: "author-1",
      name: "Robert C. Martin",
      biography: "Software engineer",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const repository = {
      findById: vi.fn().mockResolvedValue(author),
      delete: vi.fn(),
    } as unknown as AuthorRepository;

    const checker = {
      hasBooks: vi.fn().mockResolvedValue(true),
    } as unknown as AuthorBookChecker;

    const handler = new DeleteAuthorHandler(repository, checker);

    await expect(
      handler.execute({ id: "author-1" })
    ).rejects.toMatchObject({
      message: "Cannot delete an author who is associated with books",
      statusCode: 409,
    });

    expect(repository.delete).not.toHaveBeenCalled();
  });

  it("should delete author if no books are associated", async () => {
    const author = Author.create({
      id: "author-1",
      name: "Robert C. Martin",
      biography: "Software engineer",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const repository = {
      findById: vi.fn().mockResolvedValue(author),
      delete: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuthorRepository;

    const checker = {
      hasBooks: vi.fn().mockResolvedValue(false),
    } as unknown as AuthorBookChecker;

    const handler = new DeleteAuthorHandler(repository, checker);

    await handler.execute({ id: "author-1" });

    expect(checker.hasBooks).toHaveBeenCalledWith("author-1");
    expect(repository.delete).toHaveBeenCalledWith("author-1");
  });
});