
import { beforeEach, describe, expect, it, vi } from "vitest";

import { GetUserLoansUseCase } from "./get-user-loans.use-case.js";

import { Loan } from "../../../domain/aggregates/loan/loan.entity.js";
import { LoanPeriod } from "../../../domain/aggregates/loan/loan-period.vo.js";

import type { LoanRepository } from "../../../domain/repositories/loan.repository.js";

describe("GetUserLoansUseCase", () => {
  let useCase: GetUserLoansUseCase;
  let loanRepository: LoanRepository;
  let loans: Loan[];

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

    const activeLoan = Loan.create({
      id: "loan-1",
      userId: "user-1",
      bookCopyId: "copy-1",
      period: LoanPeriod.create({ borrowedAt, dueDate }),
      status: "ACTIVE",
      returnedAt: null,
      createdAt: borrowedAt,
      updatedAt: borrowedAt,
    });

    const returnedLoan = Loan.create({
      id: "loan-2",
      userId: "user-1",
      bookCopyId: "copy-2",
      period: LoanPeriod.create({ borrowedAt, dueDate }),
      status: "RETURNED",
      returnedAt: new Date("2026-11-25T10:00:00"),
      createdAt: borrowedAt,
      updatedAt: new Date("2026-11-25T10:00:00"),
    });

    loans = [activeLoan, returnedLoan];

    vi.mocked(loanRepository.findByUserId).mockResolvedValue(loans);

    useCase = new GetUserLoansUseCase(loanRepository);
  });

  it("should return all user loans", async () => {
    const result = await useCase.execute("user-1");

    expect(result).toHaveLength(2);
expect(result).toHaveLength(2);
expect(result[0]!.status).toBe("ACTIVE");
expect(result[1]!.status).toBe("RETURNED");

    expect(loanRepository.findByUserId).toHaveBeenCalledWith("user-1");
  });

  it("should return empty array when user has no loans", async () => {
    vi.mocked(loanRepository.findByUserId).mockResolvedValue([]);

    const result = await useCase.execute("user-1");

    expect(result).toEqual([]);
  });

  it("should reject when user ID is empty", async () => {
    await expect(useCase.execute("")).rejects.toThrow(
      "User ID is required"
    );

    expect(loanRepository.findByUserId).not.toHaveBeenCalled();
  });
});
