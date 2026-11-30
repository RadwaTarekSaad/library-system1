
import { describe, it, expect } from "vitest";

import { Loan } from "./loan.entity.js";
import { LoanPeriod } from "./loan-period.vo.js";

describe("Loan Entity", () => {
  const borrowedAt = new Date("2026-11-01");
  const dueDate = new Date("2026-11-15");

  const createLoan = () => {
    const period = LoanPeriod.create({
      borrowedAt,
      dueDate,
    });

    return Loan.create({
      id: "loan-1",
      userId: "user-1",
      bookCopyId: "copy-1",
      period,
      status: "ACTIVE",
      returnedAt: null,
      createdAt: borrowedAt,
      updatedAt: borrowedAt,
    });
  };

  it("should create a loan successfully", () => {
    const loan = createLoan();

    expect(loan).toBeInstanceOf(Loan);
    expect(loan.id).toBe("loan-1");
    expect(loan.userId).toBe("user-1");
    expect(loan.bookCopyId).toBe("copy-1");
    expect(loan.status).toBe("ACTIVE");
    expect(loan.returnedAt).toBeNull();
  });

  it("should reject empty user ID", () => {
    const period = LoanPeriod.create({
      borrowedAt,
      dueDate,
    });

    expect(() =>
      Loan.create({
        id: "loan-1",
        userId: " ",
        bookCopyId: "copy-1",
        period,
        status: "ACTIVE",
        returnedAt: null,
        createdAt: borrowedAt,
        updatedAt: borrowedAt,
      })
    ).toThrow("User ID is required");
  });

  it("should reject empty book copy ID", () => {
    const period = LoanPeriod.create({
      borrowedAt,
      dueDate,
    });

    expect(() =>
      Loan.create({
        id: "loan-1",
        userId: "user-1",
        bookCopyId: " ",
        period,
        status: "ACTIVE",
        returnedAt: null,
        createdAt: borrowedAt,
        updatedAt: borrowedAt,
      })
    ).toThrow("Book copy ID is required");
  });

  it("should return a book successfully", () => {
    const loan = createLoan();
    const returnedAt = new Date("2026-11-10");

    loan.returnBook(returnedAt);

    expect(loan.status).toBe("RETURNED");
    expect(loan.returnedAt).toEqual(returnedAt);
  });

  it("should reject returning an already returned book", () => {
    const loan = createLoan();

    loan.returnBook();

    expect(() => loan.returnBook()).toThrow(
      "Loan has already been returned"
    );
  });

  it("should return true when loan is overdue", () => {
    const loan = createLoan();

    expect(
      loan.isOverdue(new Date("2026-11-20"))
    ).toBe(true);
  });

  it("should return false when loan is not overdue", () => {
    const loan = createLoan();

    expect(
      loan.isOverdue(new Date("2026-11-10"))
    ).toBe(false);
  });

  it("should return false when loan is returned", () => {
    const loan = createLoan();

    loan.returnBook(new Date("2026-11-10"));

    expect(
      loan.isOverdue(new Date("2026-11-20"))
    ).toBe(false);
  });
});
