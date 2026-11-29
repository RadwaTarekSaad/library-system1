import type { AuthorRepository } from "../../../../domain/repositories/author.repository.js";
import type { Author } from "../../../../domain/aggregates/author/author.entity.js";

export class GetAuthorByIdHandler {
  constructor(
    private readonly authorRepository: AuthorRepository
  ) {}

  async execute(id: string): Promise<Author> {
    const author = await this.authorRepository.findById(id);

    if (!author) {
      const error = new Error("Author not found") as Error & {
        statusCode: number;
      };

      error.statusCode = 404;
      throw error;
    }

    return author;
  }
}