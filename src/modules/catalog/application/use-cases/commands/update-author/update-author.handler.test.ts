import { describe, it, expect, vi } from "vitest";
import { UpdateAuthorHandler } from "./update-author.handler.js";
import type { AuthorRepository } from "../../../../domain/repositories/author.repository.js";
import { Author } from "../../../../domain/aggregates/author/author.entity.js";

describe("UpdateAuthorHandler", () => {
  it("should update author successfully", async () => {
    const author = Author.create({
      id: "author-1",
      name: "Old Name",
      biography: "Old biography",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const repository = {
      findById: vi.fn().mockResolvedValue(author),
      save: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuthorRepository;

    const handler = new UpdateAuthorHandler(repository);

    const result = await handler.execute({
      id: "author-1",
      name: "New Name",
      biography: "New biography",
    });

    expect(result.name).toBe("New Name");
    expect(result.biography).toBe("New biography");
    expect(repository.save).toHaveBeenCalledWith(author);
  });

  it("should throw 404 if author does not exist", async () => {
    const repository = {
      findById: vi.fn().mockResolvedValue(null),
      save: vi.fn(),
    } as unknown as AuthorRepository;

    const handler = new UpdateAuthorHandler(repository);

    await expect(
      handler.execute({
        id: "unknown-id",
        name: "New Name",
      })
    ).rejects.toMatchObject({
      message: "Author not found",
      statusCode: 404,
    });

    expect(repository.save).not.toHaveBeenCalled();
  });

  it("should update biography only", async () => {
    const author = Author.create({
      id: "author-1",
      name: "Robert C. Martin",
      biography: "Old biography",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const repository = {
      findById: vi.fn().mockResolvedValue(author),
      save: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuthorRepository;

    const handler = new UpdateAuthorHandler(repository);

    const result = await handler.execute({
      id: "author-1",
      biography: "New biography",
    });

    expect(result.name).toBe("Robert C. Martin");
    expect(result.biography).toBe("New biography");
  });
});