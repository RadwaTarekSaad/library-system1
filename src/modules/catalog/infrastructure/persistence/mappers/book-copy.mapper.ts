import { BookCopy } from "../../../domain/aggregates/book-copy/book-copy.entity.js";
import { bookCopies } from "../schemas/book-copies.schema.js";

type BookCopyRecord = typeof bookCopies.$inferSelect;

export class BookCopyMapper {
  static toDomain(record: BookCopyRecord): BookCopy {
    return BookCopy.create({
      id: record.id,
      bookId: record.bookId,
      barcode: record.barcode,
      status: record.status as BookCopy["status"],
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }

  static toPersistence(bookCopy: BookCopy) {
    return {
      id: bookCopy.id,
      bookId: bookCopy.bookId,
      barcode: bookCopy.barcode,
      status: bookCopy.status,
      createdAt: bookCopy.createdAt,
      updatedAt: bookCopy.updatedAt,
    };
  }
}