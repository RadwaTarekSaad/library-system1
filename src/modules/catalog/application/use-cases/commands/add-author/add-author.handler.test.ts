import { describe, it, expect, beforeEach, vi } from "vitest";

import { AddAuthorHandler } from "./add-author.handler.js";
import type { AuthorRepository } from "../../../../domain/repositories/author.repository.js";

describe("AddAuthorHandler", () => {
  let handler: AddAuthorHandler;
  let authorRepository: AuthorRepository;

  beforeEach(() => {
    authorRepository = {
      save: vi.fn(),
      findById: vi.fn(),
      findAll: vi.fn(),
      delete: vi.fn(),
    };

    handler = new AddAuthorHandler(authorRepository);
  });

  it("should create and save an author successfully", async () => {
    const command = {
      name: "Robert C. Martin",
      biography: "Software engineer and author",
    };

    const result = await handler.execute(command);

    expect(result.id).toBeDefined();
    expect(result.name).toBe(command.name);
    expect(result.biography).toBe(command.biography);

    expect(authorRepository.save).toHaveBeenCalledWith(result);
  });

  it("should generate a unique ID for the author", async () => {
    const firstAuthor = await handler.execute({
      name: "Author One",
      biography: "Biography One",
    });

    const secondAuthor = await handler.execute({
      name: "Author Two",
      biography: "Biography Two",
    });

    expect(firstAuthor.id).not.toBe(secondAuthor.id);
  });

  it("should reject an empty author name", async () => {
    await expect(
      handler.execute({
        name: " ",
        biography: "Test biography",
      })
    ).rejects.toThrow("Author name is required");

    expect(authorRepository.save).not.toHaveBeenCalled();
  });
});