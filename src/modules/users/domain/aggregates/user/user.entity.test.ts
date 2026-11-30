
import { describe, it, expect } from "vitest";
import { User } from "./user.entity.js";

describe("User Entity", () => {
  const validUser = {
    id: "user-123",
    firstName: "Tata",
    lastName: "Badran",
    email: "tata@example.com",
    passwordHash: "hashed-password",
    role: "MEMBER" as const,
    isEmailVerified: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  it("should create a user successfully", () => {
    const user = User.create(validUser);

    expect(user.id).toBe(validUser.id);
    expect(user.email).toBe(validUser.email);
    expect(user.role).toBe("MEMBER");
  });

  it("should reject an empty user ID", () => {
    expect(() =>
      User.create({ ...validUser, id: "" }),
    ).toThrow("User ID is required");
  });

  it("should reject an empty first name", () => {
    expect(() =>
      User.create({ ...validUser, firstName: "" }),
    ).toThrow("First name is required");
  });

  it("should reject an empty last name", () => {
    expect(() =>
      User.create({ ...validUser, lastName: "" }),
    ).toThrow("Last name is required");
  });

  it("should reject an empty email", () => {
    expect(() =>
      User.create({ ...validUser, email: "" }),
    ).toThrow("Email is required");
  });

  it("should reject an empty password hash", () => {
    expect(() =>
      User.create({ ...validUser, passwordHash: "" }),
    ).toThrow("Password hash is required");
  });

  it("should reject an invalid email", () => {
    expect(() =>
      User.create({ ...validUser, email: "invalid-email" }),
    ).toThrow("Invalid email address");
  });

  it("should reject an invalid user role", () => {
    expect(() =>
      User.create({ ...validUser, role: "SUPER_ADMIN" as never }),
    ).toThrow("Invalid user role");
  });

  it("should trim first and last names", () => {
    const user = User.create({
      ...validUser,
      firstName: "  Tata  ",
      lastName: "  Badran  ",
    });

    expect(user.firstName).toBe("Tata");
    expect(user.lastName).toBe("Badran");
  });

  it("should verify user email successfully", () => {
    const user = User.create(validUser);
    const verifiedAt = new Date("2026-11-30T20:00:00Z");

    user.verifyEmail(verifiedAt);

    expect(user.isEmailVerified).toBe(true);
    expect(user.updatedAt).toEqual(verifiedAt);
  });

  it("should not change updatedAt when email is already verified", () => {
    const user = User.create({
      ...validUser,
      isEmailVerified: true,
    });

    const originalUpdatedAt = user.updatedAt;

    user.verifyEmail();

    expect(user.isEmailVerified).toBe(true);
    expect(user.updatedAt).toEqual(originalUpdatedAt);
  });
});
