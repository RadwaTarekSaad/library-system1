
import { eq } from "drizzle-orm";

import { db } from "../../../../../shared/database/client.js";

import { users } from "../schemas/users.schema.js";
import { UserMapper } from "../mappers/user.mapper.js";

import type { UserRepository } from "../../../domain/repositories/user.repository.js";
import type { User } from "../../../domain/aggregates/user/user.entity.js";

export class DrizzleUserRepository implements UserRepository {
  async save(user: User): Promise<void> {
    await db.insert(users).values({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      passwordHash: user.passwordHash,
      role: user.role,
      isEmailVerified: user.isEmailVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }

  async update(user: User): Promise<void> {
    await db
      .update(users)
      .set({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        passwordHash: user.passwordHash,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        updatedAt: user.updatedAt,
      })
      .where(eq(users.id, user.id));
  }

  async findById(id: string): Promise<User | null> {
    const [row] = await db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    return row ? UserMapper.toDomain(row) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const [row] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    return row ? UserMapper.toDomain(row) : null;
  }
}
