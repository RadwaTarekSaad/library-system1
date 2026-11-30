
import { describe, it, expect, vi, beforeEach } from "vitest";

import { RegisterUserUseCase } from "./register-user.use-case.js";

import type { UserRepository } from "../../../../domain/repositories/user.repository.js";
import type { PasswordHasher } from "../../../ports/password-hasher.port.js";
import type { EmailSender } from "../../../ports/email-sender.port.js";
import type { VerificationCodeStore } from "../../../ports/verification-code-store.port.js";

describe("RegisterUserUseCase", () => {
  let useCase: RegisterUserUseCase;
  let userRepository: UserRepository;
  let passwordHasher: PasswordHasher;
  let emailSender: EmailSender;
  let verificationCodeStore: VerificationCodeStore;

  beforeEach(() => {
    userRepository = {
      save: vi.fn(),
      update: vi.fn(),
      findById: vi.fn(),
      findByEmail: vi.fn(),
    };

    passwordHasher = {
      hash: vi.fn().mockResolvedValue("hashed-password"),
      compare: vi.fn(),
    };

    emailSender = {
      sendVerificationEmail: vi.fn().mockResolvedValue(undefined),
    };

    verificationCodeStore = {
      save: vi.fn().mockResolvedValue(undefined),
      find: vi.fn(),
      delete: vi.fn(),
    };

    useCase = new RegisterUserUseCase(
      userRepository,
      passwordHasher,
      emailSender,
      verificationCodeStore,
    );
  });

  const command = {
    firstName: "Tata",
    lastName: "Badran",
    email: "tata@example.com",
    password: "Password123",
  };

  it("should register a user and send verification email", async () => {
    const user = await useCase.execute(command);

    expect(user.id).toBeDefined();
    expect(user.firstName).toBe("Tata");
    expect(user.lastName).toBe("Badran");
    expect(user.email).toBe("tata@example.com");
    expect(user.passwordHash).toBe("hashed-password");
    expect(user.role).toBe("MEMBER");
    expect(user.isEmailVerified).toBe(false);

    expect(userRepository.findByEmail).toHaveBeenCalledWith(
      "tata@example.com",
    );
    expect(passwordHasher.hash).toHaveBeenCalledWith("Password123");
    expect(userRepository.save).toHaveBeenCalledWith(user);

    const savedCode = vi.mocked(verificationCodeStore.save).mock.calls[0];
    const sentCode = vi.mocked(emailSender.sendVerificationEmail).mock.calls[0];

    expect(savedCode).toBeDefined();
    expect(sentCode).toBeDefined();

    if (!savedCode || !sentCode) {
      throw new Error("Verification code was not saved or sent");
    }

    expect(savedCode[0]).toBe("tata@example.com");
    expect(savedCode[1]).toMatch(/^\d{6}$/);
    expect(savedCode[2]).toBe(120);

    expect(sentCode[0]).toBe("tata@example.com");
    expect(sentCode[1]).toBe(savedCode[1]);
  });

  it("should normalize email before registration", async () => {
    await useCase.execute({
      ...command,
      email: " TATA@EXAMPLE.COM ",
    });

    expect(userRepository.findByEmail).toHaveBeenCalledWith(
      "tata@example.com",
    );

    expect(verificationCodeStore.save).toHaveBeenCalledWith(
      "tata@example.com",
      expect.any(String),
      120,
    );
  });

  it("should reject registration when email already exists", async () => {
    vi.mocked(userRepository.findByEmail).mockResolvedValue({
      id: "existing-user",
    } as never);

    await expect(
      useCase.execute(command),
    ).rejects.toThrow("Email is already registered");

    expect(passwordHasher.hash).not.toHaveBeenCalled();
    expect(userRepository.save).not.toHaveBeenCalled();
    expect(verificationCodeStore.save).not.toHaveBeenCalled();
    expect(emailSender.sendVerificationEmail).not.toHaveBeenCalled();
  });
});
