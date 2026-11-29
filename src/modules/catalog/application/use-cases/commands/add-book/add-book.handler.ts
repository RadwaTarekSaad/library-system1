
import { randomUUID } from "node:crypto";

import { Book } from "../../../../domain/aggregates/book/book.entity.js";
import type { BookRepository } from "../../../../domain/repositories/book.repository.js";

import type { AddBookCommand } from "./add-book.command.js";

export class AddBookHandler {
  constructor(
    private readonly bookRepository: BookRepository
  ) {}

  async execute(command: AddBookCommand): Promise<Book> {
    const existingBook = await this.bookRepository.findByISBN(command.isbn);

    if (existingBook) {
      throw new Error("A book with this ISBN already exists");
    }

    const book = Book.create({
      id: randomUUID(),
      title: command.title,
      description: command.description,
      isbn: command.isbn,
      publishedYear: command.publishedYear,
      authorIds: command.authorIds,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await this.bookRepository.save(book);

    return book;
  }
}
