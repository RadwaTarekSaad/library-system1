import type { Author } from "../aggregates/author/author.entity.js";

export interface AuthorRepository {
  save(author: Author): Promise<void>;

  findById(id: string): Promise<Author | null>;

  findAll(): Promise<Author[]>;

  delete(id: string): Promise<void>;
}