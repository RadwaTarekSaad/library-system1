
import { beforeEach, describe, expect, it, vi } from "vitest";

import { BorrowBookUseCase } from "./borrow-book.use-case.js";

import type { LoanRepository } from "../../../domain/repositories/loan.repository.js";
import type { BookCopyReader } from "../../ports/book-copy-reader.port.js";
import type { BorrowerReader } from "../../ports/borrower-reader.port.js";
import type { BookCopyStatusUpdater } from "../../ports/book-copy-status-updater.port.js";

import { BorrowingPolicy } from "../../../domain/services/borrowing-policy.service.js";

describe("BorrowBookUseCase", () => {
  let useCase: BorrowBookUseCase;

  let loanRepository: LoanRepository;
  let bookCopyReader: BookCopyReader;
  let borrowerReader: BorrowerReader;
  let bookCopyStatusUpdater: BookCopyStatusUpdater;

  beforeEach(() => {
loanRepository = {
  save: vi.fn(),
  findById: vi.fn(),
  findByUserId: vi.fn(),
  findActiveByBookCopyId: vi.fn(),
  findActiveByUserId: vi.fn(),
  findAll: vi.fn(),
};

    bookCopyReader = {
      findById: vi.fn(),
    };

    borrowerReader = {
      exists: vi.fn(),
    };

    bookCopyStatusUpdater = {
      updateStatus: vi.fn(),
    };

    vi.mocked(borrowerReader.exists).mockResolvedValue(true);

    vi.mocked(bookCopyReader.findById).mockResolvedValue({
      id: "copy-1",
      status: "AVAILABLE",
    });

    vi.mocked(loanRepository.findActiveByBookCopyId).mockResolvedValue(null);

    vi.mocked(loanRepository.findActiveByUserId).mockResolvedValue([]);

    vi.mocked(bookCopyStatusUpdater.updateStatus).mockResolvedValue(true);

    vi.mocked(loanRepository.save).mockResolvedValue(undefined);

    useCase = new BorrowBookUseCase(
      loanRepository,
      bookCopyReader,
      borrowerReader,
      bookCopyStatusUpdater,
      BorrowingPolicy.create({ maxActiveLoans: 3 }),
      14
    );
  });

  it("should borrow a book successfully", async () => {
    const result = await useCase.execute({
      userId: "user-1",
      bookCopyId: "copy-1",
    });

    expect(result.status).toBe("ACTIVE");

    expect(bookCopyStatusUpdater.updateStatus).toHaveBeenCalledWith(
      "copy-1",
      "BORROWED"
    );

    expect(loanRepository.save).toHaveBeenCalledOnce();
  });

  it("should reject borrowing when borrower does not exist", async () => {
    vi.mocked(borrowerReader.exists).mockResolvedValue(false);

    await expect(
      useCase.execute({
        userId: "user-1",
        bookCopyId: "copy-1",
      })
    ).rejects.toThrow("Borrower does not exist");

    expect(loanRepository.save).not.toHaveBeenCalled();
  });

  it("should reject borrowing when book copy does not exist", async () => {
    vi.mocked(bookCopyReader.findById).mockResolvedValue(null);

    await expect(
      useCase.execute({
        userId: "user-1",
        bookCopyId: "copy-1",
      })
    ).rejects.toThrow("Book copy does not exist");

    expect(loanRepository.save).not.toHaveBeenCalled();
  });

  it("should reject borrowing when book copy is not available", async () => {
    vi.mocked(bookCopyReader.findById).mockResolvedValue({
      id: "copy-1",
      status: "BORROWED",
    });

    await expect(
      useCase.execute({
        userId: "user-1",
        bookCopyId: "copy-1",
      })
    ).rejects.toThrow("Book copy is not available");

    expect(loanRepository.save).not.toHaveBeenCalled();
  });

  it("should reject borrowing when book copy already has an active loan", async () => {
    vi.mocked(loanRepository.findActiveByBookCopyId).mockResolvedValue(
      {} as NonNullable<
        Awaited<ReturnType<LoanRepository["findActiveByBookCopyId"]>>
      >
    );

    await expect(
      useCase.execute({
        userId: "user-1",
        bookCopyId: "copy-1",
      })
    ).rejects.toThrow("Book copy already has an active loan");

    expect(loanRepository.save).not.toHaveBeenCalled();
  });

  it("should reject borrowing when user reaches maximum active loans", async () => {
    vi.mocked(loanRepository.findActiveByUserId).mockResolvedValue(
      Array.from(
        { length: 3 },
        () => ({}) as Awaited<
          ReturnType<LoanRepository["findActiveByUserId"]>
        >[number]
      )
    );

    await expect(
      useCase.execute({
        userId: "user-1",
        bookCopyId: "copy-1",
      })
    ).rejects.toThrow("Maximum active loans limit reached");

    expect(loanRepository.save).not.toHaveBeenCalled();
  });

  it("should reject borrowing when book copy status cannot be updated", async () => {
    vi.mocked(bookCopyStatusUpdater.updateStatus).mockResolvedValue(false);

    await expect(
      useCase.execute({
        userId: "user-1",
        bookCopyId: "copy-1",
      })
    ).rejects.toThrow("Could not update book copy status");

    expect(loanRepository.save).not.toHaveBeenCalled();
  });
});
