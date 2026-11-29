import { eq } from "drizzle-orm";

import { db } from "../../../../../shared/database/client.js";
import { books } from "../schemas/books.schema.js";
import { Book } from "../../../domain/aggregates/book/book.entity.js";
import type { BookRepository } from "../../../domain/repositories/book.repository.js";
import { BookMapper } from "../mappers/book.mapper.js";
import { bookAuthors } from "../schemas/book-authors.schema.js";

export class DrizzleBookRepository implements BookRepository {
    private async getAuthorIds(bookId: string): Promise<string[]> {
  const records = await db
    .select({
      authorId: bookAuthors.authorId,
    })
    .from(bookAuthors)
    .where(eq(bookAuthors.bookId, bookId));

  return records.map((record) => record.authorId);
}
 async save(book: Book): Promise<void> {
  const data = BookMapper.toPersistence(book);

  await db.transaction(async (tx) => {
    await tx
      .insert(books)
      .values(data)
      .onConflictDoUpdate({
        target: books.id,
        set: {
          title: data.title,
          description: data.description,
          isbn: data.isbn,
          publishedYear: data.publishedYear,
          updatedAt: data.updatedAt,
        },
      });

    await tx
      .delete(bookAuthors)
      .where(eq(bookAuthors.bookId, book.id));

    if (book.authorIds.length > 0) {
      await tx.insert(bookAuthors).values(
        book.authorIds.map((authorId) => ({
          bookId: book.id,
          authorId,
        }))
      );
    }
  });
}

 async findById(id: string): Promise<Book | null> {
  const [record] = await db
    .select()
    .from(books)
    .where(eq(books.id, id))
    .limit(1);

  if (!record) return null;

  const authorIds = await this.getAuthorIds(id);

  return BookMapper.toDomain(record, authorIds);
}
 async findAll(): Promise<Book[]> {
  const records = await db.select().from(books);

  return Promise.all(
    records.map(async (record) => {
      const authorIds = await this.getAuthorIds(record.id);

      return BookMapper.toDomain(record, authorIds);
    })
  );
}

 async findByISBN(isbn: string): Promise<Book | null> {
  const [record] = await db
    .select()
    .from(books)
    .where(eq(books.isbn, isbn))
    .limit(1);

  if (!record) return null;

  const authorIds = await this.getAuthorIds(record.id);

  return BookMapper.toDomain(record, authorIds);
}



async delete(id: string): Promise<void> {
  await db.transaction(async (tx) => {
    // First, delete the book-author relationships
    await tx
      .delete(bookAuthors)
      .where(eq(bookAuthors.bookId, id));

    // Then, delete the book
    await tx
      .delete(books)
      .where(eq(books.id, id));
  });
}

}
