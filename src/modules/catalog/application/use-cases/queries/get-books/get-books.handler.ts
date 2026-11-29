import type { BookRepository } from "../../../../domain/repositories/book.repository.js";
import type { Book } from "../../../../domain/aggregates/book/book.entity.js";

export class GetBooksHandler {
  constructor(
    private readonly bookRepository: BookRepository
  ) {}

  async execute(): Promise<Book[]> {
    return this.bookRepository.findAll();
  }
}