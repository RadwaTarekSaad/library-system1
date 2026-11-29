import type { BookCopy } from "../../../../domain/aggregates/book-copy/book-copy.entity.js";
import type { BookCopyRepository } from "../../../../domain/repositories/book-copy.repository.js";
import type { GetBookCopyByBarcodeQuery } from "./get-book-copy-by-barcode.query.js";

export class GetBookCopyByBarcodeHandler {
  constructor(
    private readonly bookCopyRepository: BookCopyRepository
  ) {}

  async execute(
    query: GetBookCopyByBarcodeQuery
  ): Promise<BookCopy | null> {
    return this.bookCopyRepository.findByBarcode(query.barcode);
  }
}