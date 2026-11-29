import type { BookCopy } from "../../../../domain/aggregates/book-copy/book-copy.entity.js";
import type { BookCopyRepository } from "../../../../domain/repositories/book-copy.repository.js";
import type { GetBookCopiesQuery } from "./get-book-copies.query.js";

export class GetBookCopiesHandler {
  constructor(
    private readonly bookCopyRepository: BookCopyRepository
  ) {}

  async execute(query: GetBookCopiesQuery): Promise<BookCopy[]> {
    return this.bookCopyRepository.findByBookId(query.bookId);
  }
}