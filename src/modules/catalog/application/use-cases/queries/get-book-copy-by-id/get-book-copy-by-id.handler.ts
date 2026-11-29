import type { BookCopy } from "../../../../domain/aggregates/book-copy/book-copy.entity.js";
import type { BookCopyRepository } from "../../../../domain/repositories/book-copy.repository.js";
import type { GetBookCopyByIdQuery } from "./get-book-copy-by-id.query.js";

export class GetBookCopyByIdHandler {
  constructor(
    private readonly bookCopyRepository: BookCopyRepository
  ) {}

  async execute(query: GetBookCopyByIdQuery): Promise<BookCopy | null> {
    return this.bookCopyRepository.findById(query.id);
  }
}