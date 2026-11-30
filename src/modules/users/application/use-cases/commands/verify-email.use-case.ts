import type { UserRepository } from "../../../domain/repositories/user.repository.js";

import type { VerificationCodeStore } from "../../../application/ports/verification-code-store.port.js";

import type { VerifyEmailCommand } from "./verify-email.command.js";
export class VerifyEmailUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly verificationCodeStore: VerificationCodeStore,
  ) {}

  async execute(command: VerifyEmailCommand): Promise<void> {
    const email = command.email.trim().toLowerCase();

    const storedCode = await this.verificationCodeStore.find(email);

    if (!storedCode) {
      throw new Error("Verification code is invalid or expired");
    }

    if (storedCode !== command.verificationCode.trim()) {
      throw new Error("Invalid verification code");
    }

    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new Error("User not found");
    }

    user.verifyEmail();

    await this.userRepository.update(user);

    await this.verificationCodeStore.delete(email);
  }
}
