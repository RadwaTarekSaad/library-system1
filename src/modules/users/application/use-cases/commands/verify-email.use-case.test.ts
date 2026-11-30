
import { describe, it, expect, beforeEach, vi } from "vitest";

import { VerifyEmailUseCase } from "./verify-email.use-case.js";
import type { UserRepository } from "../../../domain/repositories/user.repository.js";
import type { VerificationCodeStore } from "../../ports/verification-code-store.port.js";
import { User } from "../../../domain/aggregates/user/user.entity.js";

describe("VerifyEmailUseCase", () => {
  let userRepository: UserRepository;
  let verificationCodeStore: VerificationCodeStore;
  let useCase: VerifyEmailUseCase;

  const user = User.create({
    id: "user-123",
    firstName: "Test",
    lastName: "User",
    email: "test@example.com",
    passwordHash: "hashed-password",
    role: "MEMBER",
    isEmailVerified: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  beforeEach(() => {
    vi.clearAllMocks();

    userRepository = {
      save: vi.fn(),
      update: vi.fn(),
      findById: vi.fn(),
      findByEmail: vi.fn().mockResolvedValue(user),
    };

    verificationCodeStore = {
      save: vi.fn(),
      find: vi.fn().mockResolvedValue("123456"),
      delete: vi.fn(),
    };

    useCase = new VerifyEmailUseCase(
      userRepository,
      verificationCodeStore,
    );
  });

  it("should verify email successfully", async () => {
    await useCase.execute({
      email: "test@example.com",
      verificationCode: "123456",
    });

    expect(user.isEmailVerified).toBe(true);
    expect(userRepository.update).toHaveBeenCalledWith(user);
    expect(verificationCodeStore.delete).toHaveBeenCalledWith(
      "test@example.com",
    );
  });

  it("should reject an invalid verification code", async () => {
    vi.mocked(verificationCodeStore.find).mockResolvedValue("999999");

    await expect(
      useCase.execute({
        email: "test@example.com",
        verificationCode: "123456",
      }),
    ).rejects.toThrow("Invalid verification code");

    expect(userRepository.update).not.toHaveBeenCalled();
    expect(verificationCodeStore.delete).not.toHaveBeenCalled();
  });

  it("should reject a missing verification code", async () => {
    vi.mocked(verificationCodeStore.find).mockResolvedValue(null);

    await expect(
      useCase.execute({
        email: "test@example.com",
        verificationCode: "123456",
      }),
    ).rejects.toThrow("Verification code is invalid or expired");
  });

  it("should reject when user does not exist", async () => {
    vi.mocked(userRepository.findByEmail).mockResolvedValue(null);

    await expect(
      useCase.execute({
        email: "test@example.com",
        verificationCode: "123456",
      }),
    ).rejects.toThrow("User not found");

    expect(userRepository.update).not.toHaveBeenCalled();
  });

  it("should normalize email before lookup and deletion", async () => {
    await useCase.execute({
      email: " TEST@EXAMPLE.COM ",
      verificationCode: "123456",
    });

    expect(verificationCodeStore.find).toHaveBeenCalledWith(
      "test@example.com",
    );
    expect(userRepository.findByEmail).toHaveBeenCalledWith(
      "test@example.com",
    );
    expect(verificationCodeStore.delete).toHaveBeenCalledWith(
      "test@example.com",
    );
  });
});
