
import { Book } from "../../../domain/aggregates/book/book.entity.js";
import { books } from "../schemas/books.schema.js";

type BookRecord = typeof books.$inferSelect;

export class BookMapper {
 static toDomain(
    record: BookRecord,
    authorIds: string[]
  ): Book {
    return Book.create({
      id: record.id,
      title: record.title,
      description: record.description,
      isbn: record.isbn,
      publishedYear: record.publishedYear,
      authorIds,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
}

  static toPersistence(book: Book) { //from entity to database shape
    return {
      id: book.id,
      title: book.title,
      description: book.description,
      isbn: book.isbn,
      publishedYear: book.publishedYear,
      createdAt: book.createdAt,
      updatedAt: book.updatedAt,
    };
  }
}
