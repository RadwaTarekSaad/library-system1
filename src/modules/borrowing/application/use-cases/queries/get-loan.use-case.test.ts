
import { beforeEach, describe, expect, it, vi } from "vitest";

import { GetLoanUseCase } from "./get-loan.use-case.js";

import { Loan } from "../../../domain/aggregates/loan/loan.entity.js";
import { LoanPeriod } from "../../../domain/aggregates/loan/loan-period.vo.js";

import type { LoanRepository } from "../../../domain/repositories/loan.repository.js";

describe("GetLoanUseCase", () => {
  let useCase: GetLoanUseCase;
  let loanRepository: LoanRepository;
  let loan: Loan;

  beforeEach(() => {
    loanRepository = {
      save: vi.fn(),
      findById: vi.fn(),
      findActiveByBookCopyId: vi.fn(),
      findActiveByUserId: vi.fn(),
      findByUserId: vi.fn(),
      findAll: vi.fn(),
    };

    const borrowedAt = new Date("2026-11-20T10:00:00");
    const dueDate = new Date("2026-12-04T10:00:00");

    loan = Loan.create({
      id: "loan-1",
      userId: "user-1",
      bookCopyId: "copy-1",
      period: LoanPeriod.create({ borrowedAt, dueDate }),
      status: "ACTIVE",
      returnedAt: null,
      createdAt: borrowedAt,
      updatedAt: borrowedAt,
    });

    vi.mocked(loanRepository.findById).mockResolvedValue(loan);

    useCase = new GetLoanUseCase(loanRepository);
  });

  it("should return loan successfully", async () => {
    const result = await useCase.execute("loan-1");

    expect(result).toBe(loan);
    expect(loanRepository.findById).toHaveBeenCalledWith("loan-1");
  });

  it("should reject when loan ID is empty", async () => {
    await expect(useCase.execute("")).rejects.toThrow(
      "Loan ID is required"
    );

    expect(loanRepository.findById).not.toHaveBeenCalled();
  });

  it("should reject when loan does not exist", async () => {
    vi.mocked(loanRepository.findById).mockResolvedValue(null);

    await expect(useCase.execute("loan-2")).rejects.toThrow(
      "Loan does not exist"
    );
  });
});
