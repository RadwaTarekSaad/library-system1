
import { DrizzleBookCopyRepository } from "../../../catalog/infrastructure/persistence/repositories/drizzle-book-copy.repository.js";

import type {
  BookCopyReader,
  BookCopyStatus,
} from "../../application/ports/book-copy-reader.port.js";

import type {
  BookCopyStatusUpdater,
  BorrowableBookCopyStatus,
} from "../../application/ports/book-copy-status-updater.port.js";

export class CatalogBookCopyAdapter
  implements BookCopyReader, BookCopyStatusUpdater
{
  constructor(
    private readonly bookCopyRepository: DrizzleBookCopyRepository,
  ) {}

  async findById(
    bookCopyId: string,
  ): Promise<{ id: string; status: BookCopyStatus } | null> {
    const bookCopy = await this.bookCopyRepository.findById(bookCopyId);

    if (!bookCopy) return null;

    return {
      id: bookCopy.id,
      status: bookCopy.status,
    };
  }

  async updateStatus(
    bookCopyId: string,
    status: BorrowableBookCopyStatus,
  ): Promise<boolean> {
    const bookCopy = await this.bookCopyRepository.findById(bookCopyId);

    if (!bookCopy) return false;

    if (status === "BORROWED") {
      bookCopy.borrow();
    } else {
      bookCopy.return();
    }

    await this.bookCopyRepository.save(bookCopy);

    return true;
  }
}
