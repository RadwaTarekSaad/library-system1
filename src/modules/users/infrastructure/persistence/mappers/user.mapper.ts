import { User } from "../../../domain/aggregates/user/user.entity.js";
import type { UserRole } from "../../../domain/aggregates/user/user-role.js";
import type { users } from "../schemas/users.schema.js";

type UserPersistence = typeof users.$inferSelect;

export class UserMapper {
  static toDomain(row: UserPersistence): User {
    return User.create({
      id: row.id,
      firstName: row.firstName,
      lastName: row.lastName,
      email: row.email,
      passwordHash: row.passwordHash,
      role: row.role as UserRole,
      isEmailVerified: row.isEmailVerified,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    });
  }
}