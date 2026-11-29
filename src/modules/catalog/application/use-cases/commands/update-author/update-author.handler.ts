import type { AuthorRepository } from "../../../../domain/repositories/author.repository.js";
import type { Author } from "../../../../domain/aggregates/author/author.entity.js";
import type { UpdateAuthorCommand } from "./update-author.command.js";

export class UpdateAuthorHandler {
  constructor(
    private readonly authorRepository: AuthorRepository
  ) {}

  async execute(command: UpdateAuthorCommand): Promise<Author> {
    const author = await this.authorRepository.findById(command.id);

    if (!author) {
      const error = new Error("Author not found") as Error & {
        statusCode: number;
      };

      error.statusCode = 404;
      throw error;
    }

    author.update({
      ...(command.name !== undefined && { name: command.name }),
      ...(command.biography !== undefined && {
        biography: command.biography,
      }),
    });

    await this.authorRepository.save(author);

    return author;
  }
}