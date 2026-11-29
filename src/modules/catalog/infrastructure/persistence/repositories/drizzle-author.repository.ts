import { eq } from "drizzle-orm";

import { db } from "../../../../../shared/database/client.js";
import { Author } from "../../../domain/aggregates/author/author.entity.js";
import type { AuthorRepository } from "../../../domain/repositories/author.repository.js";
import { authors } from "../schemas/authors.schema.js";
import { AuthorMapper } from "../mappers/author.mapper.js";

export class DrizzleAuthorRepository implements AuthorRepository {
  async save(author: Author): Promise<void> {
    const data = AuthorMapper.toPersistence(author);

    await db
      .insert(authors)
      .values(data)
      .onConflictDoUpdate({
        target: authors.id,
        set: {
          name: data.name,
          biography: data.biography,
          updatedAt: data.updatedAt,
        },
      });
  }

  async findById(id: string): Promise<Author | null> {
    const [record] = await db
      .select()
      .from(authors)
      .where(eq(authors.id, id))
      .limit(1);

    return record ? AuthorMapper.toDomain(record) : null;
  }

  async findAll(): Promise<Author[]> {
    const records = await db.select().from(authors);

    return records.map(AuthorMapper.toDomain);
  }

  async delete(id: string): Promise<void> {
    await db.delete(authors).where(eq(authors.id, id));
  }
}