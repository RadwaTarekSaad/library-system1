import { describe, it, expect } from "vitest";
import { Author } from "./author.entity.js";

describe("Author Entity", () => {
  const validAuthor = {
    id: "author-123",
    name: "Robert C. Martin",
    biography: "Software engineer and author",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  };

  it("should create an author successfully", () => {
    const author = Author.create(validAuthor);

    expect(author.id).toBe(validAuthor.id);
    expect(author.name).toBe(validAuthor.name);
    expect(author.biography).toBe(validAuthor.biography);
  });

  it("should reject an empty author name", () => {
    expect(() =>
      Author.create({
        ...validAuthor,
        name: " ",
      })
    ).toThrow("Author name is required");
  });

  it("should update author name successfully", () => {
    const author = Author.create(validAuthor);

    author.update({
      name: "Uncle Bob",
    });

    expect(author.name).toBe("Uncle Bob");
  });

  it("should reject an empty name during update", () => {
    const author = Author.create(validAuthor);

    expect(() => {
      author.update({ name: "" });
    }).toThrow("Author name cannot be empty");
  });

  it("should update biography successfully", () => {
    const author = Author.create(validAuthor);

    author.update({
      biography: "Updated biography",
    });

    expect(author.biography).toBe("Updated biography");
  });

  it("should update updatedAt when author is modified", () => {
    const author = Author.create(validAuthor);
    const originalUpdatedAt = author.updatedAt;

    author.update({
      name: "Uncle Bob",
    });

    expect(author.updatedAt.getTime()).toBeGreaterThanOrEqual(
      originalUpdatedAt.getTime()
    );
  });
});