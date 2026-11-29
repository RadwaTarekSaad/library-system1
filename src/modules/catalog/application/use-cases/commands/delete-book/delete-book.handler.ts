import type { BookRepository } from "../../../../domain/repositories/book.repository.js";
import type { BookBorrowingChecker } from "../../../ports/book-borrowing-checker.port.js";
import type { DeleteBookCommand } from "./delete-book.command.js";

export class DeleteBookHandler {
  constructor(
    private readonly bookRepository: BookRepository,
    private readonly bookBorrowingChecker: BookBorrowingChecker
  ) {}

  async execute(command: DeleteBookCommand): Promise<void> {
    const book = await this.bookRepository.findById(command.id);

    if (!book) {
      const error = new Error("Book not found") as Error & {
        statusCode: number;
      };
      error.statusCode = 404;
      throw error;
    }

    const hasHistory =
      await this.bookBorrowingChecker.hasBorrowingHistory(command.id);

    if (hasHistory) {
      const error = new Error(
        "Cannot delete a book that has borrowing history"
      ) as Error & {
        statusCode: number;
      };
      error.statusCode = 409;
      throw error;
    }

    await this.bookRepository.delete(command.id);
  }
}