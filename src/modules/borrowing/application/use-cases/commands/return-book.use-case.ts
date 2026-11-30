
import { Loan } from "../../../domain/aggregates/loan/loan.entity.js";
import type { LoanRepository } from "../../../domain/repositories/loan.repository.js";
import type { BookCopyStatusUpdater } from "../../ports/book-copy-status-updater.port.js";
import type { ReturnBookCommand } from "./return-book.command.js";

export class ReturnBookUseCase {
  constructor(
    private readonly loanRepository: LoanRepository,
    private readonly bookCopyStatusUpdater: BookCopyStatusUpdater
  ) {}

  async execute(command: ReturnBookCommand): Promise<Loan> {
    // 1. Find loan
    const loan = await this.loanRepository.findById(command.loanId);

    if (!loan) {
      throw new Error("Loan does not exist");
    }

    // 2. Check loan status
    if (loan.status !== "ACTIVE") {
      throw new Error("Loan has already been returned");
    }

    // 3. Make book copy available
    const updated = await this.bookCopyStatusUpdater.updateStatus(
      loan.bookCopyId,
      "AVAILABLE"
    );

    if (!updated) {
      throw new Error("Could not update book copy status");
    }

    // 4. Return the loan
    loan.returnBook();

    // 5. Save updated loan
    try {
      await this.loanRepository.save(loan);
    } catch (error) {
      // Temporary compensation until we implement DB transactions
      await this.bookCopyStatusUpdater.updateStatus(
        loan.bookCopyId,
        "BORROWED"
      );

      throw error;
    }

    return loan;
  }
}
