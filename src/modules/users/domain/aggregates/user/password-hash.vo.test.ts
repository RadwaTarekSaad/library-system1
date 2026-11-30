
import { describe, it, expect } from "vitest";
import { PasswordHash } from "./password-hash.vo.js";

describe("PasswordHash Value Object", () => {
  it("should create a valid password hash", () => {
    const passwordHash = PasswordHash.create("hashed-password");

    expect(passwordHash.getValue()).toBe("hashed-password");
  });

  it("should trim whitespace", () => {
    const passwordHash = PasswordHash.create("  hashed-password  ");

    expect(passwordHash.getValue()).toBe("hashed-password");
  });

  it("should reject an empty hash", () => {
    expect(() => PasswordHash.create("")).toThrow(
      "Password hash is required",
    );
  });

  it("should reject whitespace-only hash", () => {
    expect(() => PasswordHash.create("   ")).toThrow(
      "Password hash is required",
    );
  });

  it("should compare equal hashes", () => {
    const hash1 = PasswordHash.create("hashed-password");
    const hash2 = PasswordHash.create("hashed-password");

    expect(hash1.equals(hash2)).toBe(true);
  });

  it("should reject different hashes", () => {
    const hash1 = PasswordHash.create("hash-one");
    const hash2 = PasswordHash.create("hash-two");

    expect(hash1.equals(hash2)).toBe(false);
  });
});
