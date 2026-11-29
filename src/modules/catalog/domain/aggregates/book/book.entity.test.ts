
import { describe, it, expect } from "vitest";
import { Book } from "./book.entity.js";

describe("Book Entity", () => {
  const validBook = {
    id: "book-1",
    title: "Clean Architecture",
    description: "Software architecture book",
    isbn: "9780134494166",
    publishedYear: 2017,
    authorIds: ["author-1"],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  it("should create a book successfully", () => {
    const book = Book.create(validBook);

    expect(book).toBeInstanceOf(Book);
    expect(book.title).toBe("Clean Architecture");
  });

  it("should reject an empty title", () => {
    expect(() =>
      Book.create({ ...validBook, title: "   " })
    ).toThrow("Book title is required");
  });

  it("should reject an invalid published year", () => {
    expect(() =>
      Book.create({ ...validBook, publishedYear: 0 })
    ).toThrow("Invalid published year");
  });

  it("should update book title successfully", () => {
    const book = Book.create(validBook);

    book.update({ title: "Updated Title" });

    expect(book.title).toBe("Updated Title");
  });

  it("should reject an empty title during update", () => {
    const book = Book.create(validBook);

    expect(() =>
      book.update({ title: "   " })
    ).toThrow("Book title cannot be empty");
  });
});
