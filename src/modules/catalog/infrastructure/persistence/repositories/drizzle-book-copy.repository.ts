import { eq } from "drizzle-orm";

import { db } from "../../../../../shared/database/client.js";
import { BookCopy } from "../../../domain/aggregates/book-copy/book-copy.entity.js";
import type { BookCopyRepository } from "../../../domain/repositories/book-copy.repository.js";
import { bookCopies } from "../schemas/book-copies.schema.js";
import { BookCopyMapper } from "../mappers/book-copy.mapper.js";

export class DrizzleBookCopyRepository implements BookCopyRepository {
  async save(bookCopy: BookCopy): Promise<void> {
    const data = BookCopyMapper.toPersistence(bookCopy);

    await db
      .insert(bookCopies)
      .values(data)
      .onConflictDoUpdate({
        target: bookCopies.id,
        set: {
          status: data.status,
          updatedAt: data.updatedAt,
        },
      });
  }

  async findById(id: string): Promise<BookCopy | null> {
    const [record] = await db
      .select()
      .from(bookCopies)
      .where(eq(bookCopies.id, id));

    if (!record) return null;

    return BookCopyMapper.toDomain(record);
  }

  async findByBarcode(barcode: string): Promise<BookCopy | null> {
    const [record] = await db
      .select()
      .from(bookCopies)
      .where(eq(bookCopies.barcode, barcode));

    if (!record) return null;

    return BookCopyMapper.toDomain(record);
  }

  async findByBookId(bookId: string): Promise<BookCopy[]> {
    const records = await db
      .select()
      .from(bookCopies)
      .where(eq(bookCopies.bookId, bookId));

    return records.map((record) => BookCopyMapper.toDomain(record));
  }
}