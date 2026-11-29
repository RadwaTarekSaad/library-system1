import { randomUUID } from "node:crypto";

import { BookCopy } from "../../../../domain/aggregates/book-copy/book-copy.entity.js";

import type { BookRepository } from "../../../../domain/repositories/book.repository.js";
import type { BookCopyRepository } from "../../../../domain/repositories/book-copy.repository.js";

import type { AddBookCopyCommand } from "./add-book-copy.command.js";

export class AddBookCopyHandler {
  constructor(
    private readonly bookRepository: BookRepository,
    private readonly bookCopyRepository: BookCopyRepository
  ) {}

 async execute(command: AddBookCopyCommand): Promise<BookCopy> {
  const book = await this.bookRepository.findById(command.bookId);

  if (!book) {
    const error = new Error("Book not found") as Error & {
      statusCode: number;
    };

    error.statusCode = 404;
    throw error;
  }

  const existingCopy = await this.bookCopyRepository.findByBarcode(
    command.barcode
  );

  if (existingCopy) {
    const error = new Error("Barcode already exists") as Error & {
      statusCode: number;
    };

    error.statusCode = 409;
    throw error;
  }

  const bookCopy = BookCopy.create({
    id: randomUUID(),
    bookId: command.bookId,
    barcode: command.barcode,
    status: "AVAILABLE",
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  await this.bookCopyRepository.save(bookCopy);

  return bookCopy;
}
}