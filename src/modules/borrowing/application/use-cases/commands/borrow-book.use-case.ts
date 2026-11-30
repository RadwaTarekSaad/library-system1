
import { randomUUID } from "node:crypto";

import { Loan } from "../../../domain/aggregates/loan/loan.entity.js";
import { LoanPeriod } from "../../../domain/aggregates/loan/loan-period.vo.js";
import type { LoanRepository } from "../../../domain/repositories/loan.repository.js";
import type { BorrowingPolicy } from "../../../domain/services/borrowing-policy.service.js";

import type { BookCopyReader } from "../../ports/book-copy-reader.port.js";
import type { BorrowerReader } from "../../ports/borrower-reader.port.js";
import type { BookCopyStatusUpdater } from "../../ports/book-copy-status-updater.port.js";

import type { BorrowBookCommand } from "./borrow-book.command.js";

export class BorrowBookUseCase {
  constructor(
    private readonly loanRepository: LoanRepository,
    private readonly bookCopyReader: BookCopyReader,
    private readonly borrowerReader: BorrowerReader,
    private readonly bookCopyStatusUpdater: BookCopyStatusUpdater,
    private readonly borrowingPolicy: BorrowingPolicy,
    private readonly loanDurationDays: number
  ) {}

  async execute(command: BorrowBookCommand): Promise<Loan> {
    const { userId, bookCopyId } = command;

    // 1. Check borrower exists
    const borrowerExists = await this.borrowerReader.exists(userId);

    if (!borrowerExists) {
      throw new Error("Borrower does not exist");
    }

    // 2. Check book copy exists
    const bookCopy = await this.bookCopyReader.findById(bookCopyId);

    if (!bookCopy) {
      throw new Error("Book copy does not exist");
    }

    // 3. Check book copy availability
    if (bookCopy.status !== "AVAILABLE") {
      throw new Error("Book copy is not available");
    }

    // 4. Check active loan for this copy
    const activeLoan =
      await this.loanRepository.findActiveByBookCopyId(bookCopyId);

    if (activeLoan) {
      throw new Error("Book copy already has an active loan");
    }

    // 5. Check user's active loans limit
    const activeLoans =
      await this.loanRepository.findActiveByUserId(userId);

    if (!this.borrowingPolicy.canBorrow(activeLoans.length)) {
      throw new Error("Maximum active loans limit reached");
    }

    // 6. Create loan period
    const borrowedAt = new Date();

    const dueDate = new Date(borrowedAt);
    dueDate.setDate(dueDate.getDate() + this.loanDurationDays);

    const period = LoanPeriod.create({
      borrowedAt,
      dueDate,
    });

    // 7. Create loan entity
    const loan = Loan.create({
      id: randomUUID(),
      userId,
      bookCopyId,
      period,
      status: "ACTIVE",
      returnedAt: null,
      createdAt: borrowedAt,
      updatedAt: borrowedAt,
    });

    // 8. Update book copy status
    const updated = await this.bookCopyStatusUpdater.updateStatus(
      bookCopyId,
      "BORROWED"
    );

    if (!updated) {
      throw new Error("Could not update book copy status");
    }

    // 9. Save loan
    try {
      await this.loanRepository.save(loan);
    } catch (error) {
      await this.bookCopyStatusUpdater.updateStatus(
        bookCopyId,
        "AVAILABLE"
      );

      throw error;
    }

    return loan;
  }
}
