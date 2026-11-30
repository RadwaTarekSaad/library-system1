
import { Loan } from "../../../domain/aggregates/loan/loan.entity.js";
import type { LoanRepository } from "../../../domain/repositories/loan.repository.js";

export class GetLoanUseCase {
  constructor(
    private readonly loanRepository: LoanRepository
  ) {}

  async execute(loanId: string): Promise<Loan> {
    if (!loanId.trim()) {
      throw new Error("Loan ID is required");
    }

    const loan = await this.loanRepository.findById(loanId);

    if (!loan) {
      throw new Error("Loan does not exist");
    }

    return loan;
  }
}
