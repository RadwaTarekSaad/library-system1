import { randomUUID } from "node:crypto";

import { Author } from "../../../../domain/aggregates/author/author.entity.js";
import type { AuthorRepository } from "../../../../domain/repositories/author.repository.js";
import type { AddAuthorCommand } from "./add-author.command.js";

export class AddAuthorHandler {
  constructor(
    private readonly authorRepository: AuthorRepository
  ) {}

  async execute(command: AddAuthorCommand): Promise<Author> {
    const author = Author.create({
      id: randomUUID(),
      name: command.name,
      biography: command.biography,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await this.authorRepository.save(author);

    return author;
  }
}