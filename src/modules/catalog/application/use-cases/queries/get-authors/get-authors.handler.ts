import type { AuthorRepository } from "../../../../domain/repositories/author.repository.js";
import type { Author } from "../../../../domain/aggregates/author/author.entity.js";

export class GetAuthorsHandler {
  constructor(
    private readonly authorRepository: AuthorRepository
  ) {}

  async execute(): Promise<Author[]> {
    return this.authorRepository.findAll();
  }
}