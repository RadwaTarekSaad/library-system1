
import { client_redis } from "../../../../shared/redis/redis-client.js";

import type { VerificationCodeStore } from "../../application/ports/verification-code-store.port.js";

export class RedisVerificationCodeStore implements VerificationCodeStore {
  private getKey(email: string): string {
    return `email_verification:${email.trim().toLowerCase()}`;
  }

  async save(
    email: string,
    code: string,
    expiresInSeconds: number,
  ): Promise<void> {
    await client_redis.set(this.getKey(email), code, {
      EX: expiresInSeconds,
    });
  }

  async find(email: string): Promise<string | null> {
    return await client_redis.get(this.getKey(email));
  }

  async delete(email: string): Promise<void> {
    await client_redis.del(this.getKey(email));
  }
}

