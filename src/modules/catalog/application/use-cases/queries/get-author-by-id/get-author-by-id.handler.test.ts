import { describe, it, expect, vi } from "vitest";
import { GetAuthorByIdHandler } from "./get-author-by-id.handler.js";
import type { AuthorRepository } from "../../../../domain/repositories/author.repository.js";
import { Author } from "../../../../domain/aggregates/author/author.entity.js";

describe("GetAuthorByIdHandler", () => {
  it("should return an author by ID", async () => {
    const author = Author.create({
      id: "author-1",
      name: "Robert C. Martin",
      biography: "Software engineer and author",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const repository = {
      findById: vi.fn().mockResolvedValue(author),
    } as unknown as AuthorRepository;

    const handler = new GetAuthorByIdHandler(repository);

    const result = await handler.execute("author-1");

    expect(result).toBe(author);
    expect(repository.findById).toHaveBeenCalledWith("author-1");
  });

  it("should throw 404 if author does not exist", async () => {
    const repository = {
      findById: vi.fn().mockResolvedValue(null),
    } as unknown as AuthorRepository;

    const handler = new GetAuthorByIdHandler(repository);

    await expect(handler.execute("unknown-id")).rejects.toMatchObject({
      message: "Author not found",
      statusCode: 404,
    });
  });
});