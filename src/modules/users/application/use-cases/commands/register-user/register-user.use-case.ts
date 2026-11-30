
import { randomInt, randomUUID } from "node:crypto";

import { User } from "../../../../domain/aggregates/user/user.entity.js";
import type { UserRepository } from "../../../../domain/repositories/user.repository.js";

import type { PasswordHasher } from "../../../ports/password-hasher.port.js";
import type { EmailSender } from "../../../ports/email-sender.port.js";
import type { VerificationCodeStore } from "../../../ports/verification-code-store.port.js";

import type { RegisterUserCommand } from "./register-user.command.js";

export class RegisterUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly emailSender: EmailSender,
    private readonly verificationCodeStore: VerificationCodeStore,
  ) {}

  async execute(command: RegisterUserCommand): Promise<User> {
    const email = command.email.trim().toLowerCase();

    // 1. Check if email already exists
    const existingUser = await this.userRepository.findByEmail(email);

    if (existingUser) {
      throw new Error("Email is already registered");
    }

    // 2. Hash password
    const passwordHash = await this.passwordHasher.hash(
      command.password,
    );

    // 3. Create user
    const now = new Date();

    const user = User.create({
      id: randomUUID(),
      firstName: command.firstName.trim(),
      lastName: command.lastName.trim(),
      email,
      passwordHash,
      role: "MEMBER",
      isEmailVerified: false,
      createdAt: now,
      updatedAt: now,
    });

    // 4. Save user
    await this.userRepository.save(user);

    // 5. Generate 6-digit verification code
    const verificationCode = randomInt(100000, 1000000).toString();

    // 6. Save code in Redis for 2 minutes
    await this.verificationCodeStore.save(
      email,
      verificationCode,
      120,
    );

    // 7. Send verification email
    await this.emailSender.sendVerificationEmail(
      email,
      verificationCode,
    );

    return user;
  }
}
