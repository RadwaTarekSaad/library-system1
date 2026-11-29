import { describe, it, expect, beforeEach, vi } from "vitest";

import { GetAuthorsHandler } from "./get-authors.handler.js";
import type { AuthorRepository } from "../../../../domain/repositories/author.repository.js";
import { Author } from "../../../../domain/aggregates/author/author.entity.js";

describe("GetAuthorsHandler", () => {
  let handler: GetAuthorsHandler;
  let authorRepository: AuthorRepository;

  beforeEach(() => {
    authorRepository = {
      save: vi.fn(),
      findById: vi.fn(),
      findAll: vi.fn(),
      delete: vi.fn(),
    };

    handler = new GetAuthorsHandler(authorRepository);
  });

  it("should return all authors", async () => {
    const authors = [
      Author.create({
        id: "author-1",
        name: "Robert C. Martin",
        biography: "Software engineer and author",
        createdAt: new Date(),
        updatedAt: new Date(),
      }),
      Author.create({
        id: "author-2",
        name: "Martin Fowler",
        biography: "Software developer and author",
        createdAt: new Date(),
        updatedAt: new Date(),
      }),
    ];

    vi.mocked(authorRepository.findAll).mockResolvedValue(authors);

    const result = await handler.execute();

    expect(result).toEqual(authors);
    expect(result).toHaveLength(2);
    expect(authorRepository.findAll).toHaveBeenCalledOnce();
  });

  it("should return an empty array when no authors exist", async () => {
    vi.mocked(authorRepository.findAll).mockResolvedValue([]);

    const result = await handler.execute();

    expect(result).toEqual([]);
    expect(authorRepository.findAll).toHaveBeenCalledOnce();
  });
});