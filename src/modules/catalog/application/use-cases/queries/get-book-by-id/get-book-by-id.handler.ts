import type { BookRepository } from "../../../../domain/repositories/book.repository.js";
import type { Book } from "../../../../domain/aggregates/book/book.entity.js";

export class GetBookByIdHandler {
  constructor(
    private readonly bookRepository: BookRepository
  ) {}

  async execute(id: string): Promise<Book> {
    const book = await this.bookRepository.findById(id);

   if (!book) {
  const error = new Error("Book not found") as Error & {
    statusCode: number;
  };
  error.statusCode = 404;

  throw error;
}

    return book;
  }
}