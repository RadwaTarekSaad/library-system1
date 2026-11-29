import { Author } from "../../../domain/aggregates/author/author.entity.js";
import { authors } from "../schemas/authors.schema.js";

type AuthorRecord = typeof authors.$inferSelect;

export class AuthorMapper {
  static toDomain(record: AuthorRecord): Author {
    return Author.create({
      id: record.id,
      name: record.name,
      biography: record.biography,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }

  static toPersistence(author: Author) {
    return {
      id: author.id,
      name: author.name,
      biography: author.biography,
      createdAt: author.createdAt,
      updatedAt: author.updatedAt,
    };
  }
}