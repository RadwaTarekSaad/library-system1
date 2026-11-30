
import { describe, it, expect } from "vitest";
import { LoanPeriod } from "./loan-period.vo.js";

describe("LoanPeriod Value Object", () => {
  const validPeriod = {
    borrowedAt: new Date("2026-11-01"),
    dueDate: new Date("2026-11-15"),
  };

  it("should create a loan period successfully", () => {
    const period = LoanPeriod.create(validPeriod);

    expect(period).toBeInstanceOf(LoanPeriod);
    expect(period.borrowedAt).toEqual(validPeriod.borrowedAt);
    expect(period.dueDate).toEqual(validPeriod.dueDate);
  });

  it("should reject due date before borrowed date", () => {
    expect(() =>
      LoanPeriod.create({
        borrowedAt: new Date("2026-11-15"),
        dueDate: new Date("2026-11-01"),
      })
    ).toThrow("Due date must be after borrowed date");
  });

  it("should reject due date equal to borrowed date", () => {
    const date = new Date("2026-11-01");

    expect(() =>
      LoanPeriod.create({
        borrowedAt: date,
        dueDate: date,
      })
    ).toThrow("Due date must be after borrowed date");
  });

  it("should return true when loan is overdue", () => {
    const period = LoanPeriod.create(validPeriod);

    expect(
      period.isOverdue(new Date("2026-11-20"))
    ).toBe(true);
  });

  it("should return false when loan is not overdue", () => {
    const period = LoanPeriod.create(validPeriod);

    expect(
      period.isOverdue(new Date("2026-11-10"))
    ).toBe(false);
  });

  it("should return false on the due date", () => {
    const period = LoanPeriod.create(validPeriod);

    expect(
      period.isOverdue(new Date("2026-11-15"))
    ).toBe(false);
  });
});
