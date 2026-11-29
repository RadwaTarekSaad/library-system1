
import type { BookRepository } from "../../../../domain/repositories/book.repository.js";
import type { Book } from "../../../../domain/aggregates/book/book.entity.js";
import type { UpdateBookCommand } from "./update-book.command.js";


export class UpdateBookHandler {
  constructor(
    private readonly bookRepository: BookRepository
  ) {}

  async execute(command: UpdateBookCommand): Promise<Book> {
    const book = await this.bookRepository.findById(command.id);

    if (!book) {
      const error = new Error("Book not found") as Error & {
        statusCode: number;
      };
      error.statusCode = 404;
      throw error;
    }

    if (command.isbn && command.isbn !== book.isbn) {
      const existingBook = await this.bookRepository.findByISBN(command.isbn);

      if (existingBook) {
  const error = new Error(
    "A book with this ISBN already exists"
  ) as Error & {
    statusCode: number;
  };

  error.statusCode = 409;
  throw error;
}
    }

   
book.update({
  ...(command.title !== undefined && { title: command.title }),
  ...(command.description !== undefined && {
    description: command.description,
  }),
  ...(command.isbn !== undefined && { isbn: command.isbn }),
  ...(command.publishedYear !== undefined && {
    publishedYear: command.publishedYear,
  }),
  ...(command.authorIds !== undefined && {
    authorIds: command.authorIds,
  }),
});

    await this.bookRepository.save(book);

    return book;
  }
}
