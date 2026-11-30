
import { DrizzleUserRepository } from "../../../users/infrastructure/persistence/repositories/drizzle-user.repository.js";

import type { BorrowerReader } from "../../application/ports/borrower-reader.port.js";

export class UsersBorrowerAdapter implements BorrowerReader {
  constructor(
    private readonly userRepository: DrizzleUserRepository,
  ) {}

  async exists(userId: string): Promise<boolean> {
    const user = await this.userRepository.findById(userId);

    return user !== null;
  }
}
