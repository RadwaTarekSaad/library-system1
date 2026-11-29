import type { AuthorRepository } from "../../../../domain/repositories/author.repository.js";
import type { AuthorBookChecker } from "../../../ports/author-book-checker.port.js";
import type { DeleteAuthorCommand } from "./delete-author.command.js";

export class DeleteAuthorHandler {
  constructor(
    private readonly authorRepository: AuthorRepository,
    private readonly authorBookChecker: AuthorBookChecker
  ) {}

  async execute(command: DeleteAuthorCommand): Promise<void> {
    const author = await this.authorRepository.findById(command.id);

    if (!author) {
      const error = new Error("Author not found") as Error & {
        statusCode: number;
      };

      error.statusCode = 404;
      throw error;
    }

    const hasBooks = await this.authorBookChecker.hasBooks(command.id);

    if (hasBooks) {
      const error = new Error(
        "Cannot delete an author who is associated with books"
      ) as Error & { statusCode: number };

      error.statusCode = 409;
      throw error;
    }

    await this.authorRepository.delete(command.id);
  }
}