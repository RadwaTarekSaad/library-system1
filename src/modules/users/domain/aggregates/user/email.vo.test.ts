
import { describe, it, expect } from "vitest";
import { Email } from "./email.vo.js";

describe("Email Value Object", () => {
  it("should create a valid email", () => {
    const email = Email.create("test@example.com");

    expect(email.getValue()).toBe("test@example.com");
  });

  it("should normalize email to lowercase", () => {
    const email = Email.create("TEST@EXAMPLE.COM");

    expect(email.getValue()).toBe("test@example.com");
  });

  it("should trim whitespace", () => {
    const email = Email.create("  test@example.com  ");

    expect(email.getValue()).toBe("test@example.com");
  });

  it("should reject an empty email", () => {
    expect(() => Email.create("")).toThrow("Email is required");
  });

  it("should reject an invalid email", () => {
    expect(() => Email.create("invalid-email")).toThrow(
      "Invalid email address",
    );
  });

  it("should compare two emails", () => {
    const email1 = Email.create("test@example.com");
    const email2 = Email.create("TEST@example.com");

    expect(email1.equals(email2)).toBe(true);
  });
});
