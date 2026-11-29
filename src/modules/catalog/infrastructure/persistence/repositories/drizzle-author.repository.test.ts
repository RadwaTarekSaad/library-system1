import { describe, it, expect } from "vitest";
import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";

import { DrizzleAuthorRepository } from "./drizzle-author.repository.js";
import { Author } from "../../../domain/aggregates/author/author.entity.js";
import { db } from "../../../../../shared/database/client.js";
import { authors } from "../schemas/authors.schema.js";

describe("DrizzleAuthorRepository Integration", () => {
  it("should save an author and retrieve it by ID", async () => {
    const repository = new DrizzleAuthorRepository();
    const id = randomUUID();

    const author = Author.create({
      id,
      name: "Robert C. Martin",
      biography: "Software engineer and author",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    try {
      await repository.save(author);

      const result = await repository.findById(id);

      expect(result).not.toBeNull();
      expect(result?.name).toBe("Robert C. Martin");
    } finally {
      await db.delete(authors).where(eq(authors.id, id));
    }
  });

  it("should return all authors", async () => {
    const repository = new DrizzleAuthorRepository();
    const firstId = randomUUID();
    const secondId = randomUUID();

    const createAuthor = (id: string, name: string) =>
      Author.create({
        id,
        name,
        biography: "Test biography",
        createdAt: new Date(),
        updatedAt: new Date(),
      });

    try {
      await repository.save(createAuthor(firstId, "Author One"));
      await repository.save(createAuthor(secondId, "Author Two"));

      const result = await repository.findAll();

      expect(result.some((author) => author.id === firstId)).toBe(true);
      expect(result.some((author) => author.id === secondId)).toBe(true);
    } finally {
      await db.delete(authors).where(eq(authors.id, firstId));
      await db.delete(authors).where(eq(authors.id, secondId));
    }
  });

  it("should update an author and persist the changes", async () => {
    const repository = new DrizzleAuthorRepository();
    const id = randomUUID();
    const createdAt = new Date("2024-01-01T00:00:00.000Z");

    const author = Author.create({
      id,
      name: "Original Name",
      biography: "Original biography",
      createdAt,
      updatedAt: createdAt,
    });

    try {
      await repository.save(author);

      author.update({
        name: "Updated Name",
        biography: "Updated biography",
      });

      await repository.save(author);

      const result = await repository.findById(id);

      expect(result?.name).toBe("Updated Name");
      expect(result?.biography).toBe("Updated biography");
      expect(result?.updatedAt.getTime()).toBeGreaterThan(createdAt.getTime());
    } finally {
      await db.delete(authors).where(eq(authors.id, id));
    }
  });

  it("should delete an author", async () => {
    const repository = new DrizzleAuthorRepository();
    const id = randomUUID();

    const author = Author.create({
      id,
      name: "Author To Delete",
      biography: "Testing delete",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    try {
      await repository.save(author);
      await repository.delete(id);

      const result = await repository.findById(id);

      expect(result).toBeNull();
    } finally {
      await db.delete(authors).where(eq(authors.id, id));
    }
  });
});