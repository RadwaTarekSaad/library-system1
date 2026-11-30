
import { Loan } from "../../../domain/aggregates/loan/loan.entity.js";
import type { LoanRepository } from "../../../domain/repositories/loan.repository.js";

export class GetUserLoansUseCase {
  constructor(
    private readonly loanRepository: LoanRepository
  ) {}

  async execute(userId: string): Promise<Loan[]> {
    if (!userId.trim()) {
      throw new Error("User ID is required");
    }

    return this.loanRepository.findByUserId(userId);
  }
}
