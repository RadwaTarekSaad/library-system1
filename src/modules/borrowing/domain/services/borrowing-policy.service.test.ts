
import { describe, it, expect } from "vitest";

import { BorrowingPolicy } from "./borrowing-policy.service.js";

describe("BorrowingPolicy", () => {
  it("should create a borrowing policy successfully", () => {
    const policy = BorrowingPolicy.create({
      maxActiveLoans: 5,
    });

    expect(policy).toBeInstanceOf(BorrowingPolicy);
    expect(policy.maxActiveLoans).toBe(5);
  });

  it("should reject zero maximum active loans", () => {
    expect(() =>
      BorrowingPolicy.create({
        maxActiveLoans: 0,
      })
    ).toThrow("Maximum active loans must be greater than zero");
  });

  it("should reject negative maximum active loans", () => {
    expect(() =>
      BorrowingPolicy.create({
        maxActiveLoans: -1,
      })
    ).toThrow("Maximum active loans must be greater than zero");
  });

  it("should allow borrowing when user is below the limit", () => {
    const policy = BorrowingPolicy.create({
      maxActiveLoans: 5,
    });

    expect(policy.canBorrow(3)).toBe(true);
  });

  it("should allow borrowing when user has no active loans", () => {
    const policy = BorrowingPolicy.create({
      maxActiveLoans: 5,
    });

    expect(policy.canBorrow(0)).toBe(true);
  });

  it("should reject borrowing when user reaches the limit", () => {
    const policy = BorrowingPolicy.create({
      maxActiveLoans: 5,
    });

    expect(policy.canBorrow(5)).toBe(false);
  });

  it("should reject borrowing when user exceeds the limit", () => {
    const policy = BorrowingPolicy.create({
      maxActiveLoans: 5,
    });

    expect(policy.canBorrow(6)).toBe(false);
  });
});
