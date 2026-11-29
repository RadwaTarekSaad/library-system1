import { BookCopy } from "../aggregates/book-copy/book-copy.entity.js";

export interface BookCopyRepository {
  save(bookCopy: BookCopy): Promise<void>;
  findById(id: string): Promise<BookCopy | null>;
  findByBarcode(barcode: string): Promise<BookCopy | null>;
  findByBookId(bookId: string): Promise<BookCopy[]>;
}