
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ReturnBookUseCase } from "./return-book.use-case.js";

import { Loan } from "../../../domain/aggregates/loan/loan.entity.js";
import { LoanPeriod } from "../../../domain/aggregates/loan/loan-period.vo.js";

import type { LoanRepository } from "../../../domain/repositories/loan.repository.js";
import type { BookCopyStatusUpdater } from "../../ports/book-copy-status-updater.port.js";

describe("ReturnBookUseCase", () => {
  let useCase: ReturnBookUseCase;
  let loanRepository: LoanRepository;
  let bookCopyStatusUpdater: BookCopyStatusUpdater;
  let loan: Loan;

  beforeEach(() => {
    loanRepository = {
      save: vi.fn(),
      findById: vi.fn(),
      findByUserId: vi.fn(),
      findActiveByBookCopyId: vi.fn(),
      findActiveByUserId: vi.fn(),
      findAll: vi.fn(),
    };

    bookCopyStatusUpdater = {
      updateStatus: vi.fn(),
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
    vi.mocked(loanRepository.save).mockResolvedValue(undefined);
    vi.mocked(bookCopyStatusUpdater.updateStatus).mockResolvedValue(true);

    useCase = new ReturnBookUseCase(
      loanRepository,
      bookCopyStatusUpdater
    );
  });

  it("should return a book successfully", async () => {
    const result = await useCase.execute({ loanId: "loan-1" });

    expect(result.status).toBe("RETURNED");
    expect(result.returnedAt).toBeInstanceOf(Date);

    expect(bookCopyStatusUpdater.updateStatus).toHaveBeenCalledWith(
      "copy-1",
      "AVAILABLE"
    );

    expect(loanRepository.save).toHaveBeenCalledWith(loan);
  });

  it("should reject when loan does not exist", async () => {
    vi.mocked(loanRepository.findById).mockResolvedValue(null);

    await expect(
      useCase.execute({ loanId: "loan-1" })
    ).rejects.toThrow("Loan does not exist");

    expect(loanRepository.save).not.toHaveBeenCalled();
  });

  it("should reject when loan has already been returned", async () => {
    loan.returnBook();

    await expect(
      useCase.execute({ loanId: "loan-1" })
    ).rejects.toThrow("Loan has already been returned");

    expect(bookCopyStatusUpdater.updateStatus).not.toHaveBeenCalled();
    expect(loanRepository.save).not.toHaveBeenCalled();
  });

  it("should reject when book copy status cannot be updated", async () => {
    vi.mocked(bookCopyStatusUpdater.updateStatus).mockResolvedValue(false);

    await expect(
      useCase.execute({ loanId: "loan-1" })
    ).rejects.toThrow("Could not update book copy status");

    expect(loanRepository.save).not.toHaveBeenCalled();
  });

  it("should restore book copy status if saving loan fails", async () => {
    vi.mocked(loanRepository.save).mockRejectedValue(
      new Error("Database error")
    );

    await expect(
      useCase.execute({ loanId: "loan-1" })
    ).rejects.toThrow("Database error");

    expect(bookCopyStatusUpdater.updateStatus).toHaveBeenNthCalledWith(
      1,
      "copy-1",
      "AVAILABLE"
    );

    expect(bookCopyStatusUpdater.updateStatus).toHaveBeenNthCalledWith(
      2,
      "copy-1",
      "BORROWED"
    );
  });
});
