
import { describe, it, expect } from "vitest";
import { BookCopy } from "./book-copy.entity.js";

describe("BookCopy Entity", () => {
  const validProps = {
    id: "copy-1",
    bookId: "book-1",
    barcode: "BC-1001",
    status: "AVAILABLE" as const,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  it("should create a book copy successfully", () => {
    const copy = BookCopy.create(validProps);

    expect(copy.id).toBe(validProps.id);
    expect(copy.bookId).toBe(validProps.bookId);
    expect(copy.barcode).toBe(validProps.barcode);
    expect(copy.status).toBe("AVAILABLE");
  });

  it("should reject an empty book ID", () => {
    expect(() =>
      BookCopy.create({
        ...validProps,
        bookId: "",
      })
    ).toThrow("Book ID is required");
  });

  it("should reject an empty barcode", () => {
    expect(() =>
      BookCopy.create({
        ...validProps,
        barcode: "",
      })
    ).toThrow("Barcode is required");
  });

  it("should support all valid statuses", () => {
    const statuses = [
      "AVAILABLE",
      "BORROWED",
      "LOST",
      "DAMAGED",
    ] as const;

    for (const status of statuses) {
      const copy = BookCopy.create({
        ...validProps,
        status,
      });

      expect(copy.status).toBe(status);
    }
  });



it("should borrow an available book copy", () => {
  const copy = BookCopy.create(validProps);

  copy.borrow();

  expect(copy.status).toBe("BORROWED");
});

it("should reject borrowing an already borrowed copy", () => {
  const copy = BookCopy.create({
    ...validProps,
    status: "BORROWED",
  });

  expect(() => copy.borrow()).toThrow(
    "Book copy is not available for borrowing"
  );
});

it("should return a borrowed book copy", () => {
  const copy = BookCopy.create({
    ...validProps,
    status: "BORROWED",
  });

  copy.return();

  expect(copy.status).toBe("AVAILABLE");
});

it("should reject returning an available book copy", () => {
  const copy = BookCopy.create(validProps);

  expect(copy.status).toBe("AVAILABLE");

  expect(() => {
    copy.return();
  }).toThrow("Book copy is not borrowed");
});


});
